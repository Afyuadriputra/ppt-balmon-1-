import asyncio
import os
from playwright.async_api import async_playwright

BASE_URL = "http://127.0.0.1:4173"
OUT_DIR = "public/assets/balmon/verification/v3"

VIEWPORTS = [
    ("1440x900", 1440, 900),
    ("1366x768", 1366, 768),
    ("390x844", 390, 844),
]

async def run():
    os.makedirs(OUT_DIR, exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        context = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await context.new_page()

        console_errors = []
        page_errors = []
        failed_requests = []
        private_repo_requests = []

        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: page_errors.append(str(e)))
        page.on("requestfailed", lambda req: failed_requests.append(f"{req.url} ({req.failure})"))
        page.on(
            "request",
            lambda req: private_repo_requests.append(req.url)
            if "FE-BE_Balmon" in req.url or "api.github.com" in req.url
            else None,
        )

        print("1. Opening presentation...")
        await page.goto(f"{BASE_URL}/#1", wait_until="networkidle")
        await page.wait_for_timeout(800)

        # Verify 15 slides via hash navigation & screenshots on 3 viewports (45 screenshots)
        overflow_issues = []
        for vp_name, w, h in VIEWPORTS:
            await page.set_viewport_size({"width": w, "height": h})
            for slide_num in range(1, 16):
                await page.goto(f"{BASE_URL}/#{slide_num}", wait_until="networkidle")
                await page.wait_for_timeout(450)
                await page.screenshot(path=f"{OUT_DIR}/slide-{slide_num:02d}-{vp_name}.png")

                # Check horizontal overflow
                has_overflow = await page.evaluate(
                    "() => document.documentElement.scrollWidth > window.innerWidth + 2"
                )
                if has_overflow:
                    overflow_issues.append(f"Slide {slide_num} @ {vp_name}")

        # Reset to desktop 1440x900 for interactive E2E tests
        await page.set_viewport_size({"width": 1440, "height": 900})

        # 2. Keyboard navigation forward/backward
        await page.goto(f"{BASE_URL}/#1", wait_until="networkidle")
        await page.keyboard.press("ArrowRight")
        await page.wait_for_timeout(300)
        assert "#2" in page.url, f"Expected #2 after ArrowRight, got {page.url}"
        await page.keyboard.press("ArrowLeft")
        await page.wait_for_timeout(300)
        assert "#1" in page.url, f"Expected #1 after ArrowLeft, got {page.url}"

        # 3. Activity Tag modal + Escape + modal blocks slide nav
        await page.goto(f"{BASE_URL}/#2", wait_until="networkidle")
        await page.wait_for_timeout(300)
        await page.locator("button:has-text('#46')").first.click()
        await page.wait_for_timeout(300)
        modal = page.locator("[role='dialog'][aria-modal='true']")
        assert await modal.is_visible(), "Modal did not open on Activity Tag click"

        # Pressing ArrowRight while modal is open must NOT change slide
        await page.keyboard.press("ArrowRight")
        await page.wait_for_timeout(200)
        assert "#2" in page.url, f"Slide changed while modal was open! URL: {page.url}"

        # Pressing Escape closes modal
        await page.keyboard.press("Escape")
        await page.wait_for_timeout(200)
        assert not await modal.is_visible(), "Modal did not close on Escape"

        # 4. Slide 12 Checklist: 64 items, search, filter, empty state, reset
        await page.goto(f"{BASE_URL}/#12", wait_until="networkidle")
        await page.wait_for_timeout(400)
        search_input = page.locator("input[type='search']")
        await search_input.fill("#45")
        await page.wait_for_timeout(200)
        assert await page.locator("text=Perancangan Sistem Informasi").first.is_visible()

        await search_input.fill("zzz_tidak_ada_xyz")
        await page.wait_for_timeout(200)
        assert await page.locator("text=Tidak ada butir kegiatan yang cocok dengan filter").is_visible()

        await page.locator("button:has-text('Reset Filter')").click()
        await page.wait_for_timeout(200)
        assert await page.locator("text=Menampilkan 64 dari 64 butir").is_visible()

        # 5. Slide 13 Mind Map interaction
        await page.goto(f"{BASE_URL}/#13", wait_until="networkidle")
        await page.wait_for_timeout(400)
        await page.locator("button:has-text('Manajemen Risiko TI')").click()
        await page.wait_for_timeout(200)
        assert await page.locator("h3:has-text('Manajemen Risiko TI')").is_visible()

        # 6. Slide 14 Learning Roadmap tabs
        await page.goto(f"{BASE_URL}/#14", wait_until="networkidle")
        await page.wait_for_timeout(400)
        await page.locator("button[role='tab']:has-text('IT Service & Infrastructure')").click()
        await page.wait_for_timeout(200)
        assert await page.locator("text=Pengelolaan Katalog Layanan TI").is_visible()

        # 7. Check broken images
        broken_images = await page.evaluate(
            """() => Array.from(document.querySelectorAll('img'))
                .filter(img => img.complete && img.naturalWidth === 0)
                .map(img => img.src)"""
        )

        print("E2E SUMMARY:")
        print(f"- Screenshots captured: {len(VIEWPORTS) * 15}")
        print(f"- Overflow issues: {overflow_issues}")
        print(f"- Console errors: {console_errors}")
        print(f"- Page errors: {page_errors}")
        print(f"- Failed requests: {failed_requests}")
        print(f"- Private repo requests: {private_repo_requests}")
        print(f"- Broken images: {broken_images}")

        await browser.close()

        assert len(overflow_issues) == 0, f"Overflow issues: {overflow_issues}"
        assert len(console_errors) == 0, f"Console errors: {console_errors}"
        assert len(page_errors) == 0, f"Page errors: {page_errors}"
        assert len(private_repo_requests) == 0, f"Private repo requests: {private_repo_requests}"
        assert len(broken_images) == 0, f"Broken images: {broken_images}"
        print("ALL E2E & VISUAL CHECKS PASSED!")

asyncio.run(run())
