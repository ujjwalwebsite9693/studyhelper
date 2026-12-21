import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless=True)
        page = await browser.new_page(viewport={'width': 1280, 'height': 720})
        await page.goto('https://hubstudy.online', wait_until='networkidle', timeout=30000)
        try:
            btn = page.locator('text=I Understand, Continue')
            if await btn.count() > 0:
                await btn.first.click()
                await page.wait_for_timeout(400)
        except Exception:
            pass

        btn_bot = page.locator('button.fixed.bottom-5.left-5')
        if await btn_bot.count() > 0:
            await btn_bot.first.click()
            await page.wait_for_timeout(500)
            inp = page.locator('input[placeholder*= Type your question]')
            if await inp.count() > 0:
                await inp.fill('Where are notes?')
                await page.locator('button[type=submit]').click()
                await page.wait_for_timeout(600)
            await page.screenshot(path='ss_10_chatbot.png')
            print('Captured ss_10_chatbot.png successfully!')
        await browser.close()

asyncio.run(main())