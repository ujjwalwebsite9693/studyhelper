import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless=True)
        page = await browser.new_page(viewport={'width': 1280, 'height': 720})
        await page.goto('https://hubstudy.online/blog', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(800)
        await page.screenshot(path='ss_10_blog.png')
        print('Captured ss_10_blog.png successfully!')
        await browser.close()

asyncio.run(main())