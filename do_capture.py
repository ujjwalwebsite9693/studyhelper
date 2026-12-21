import asyncio
from playwright.async_api import async_playwright

edge_path = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=edge_path, headless=True)
        ctx = await browser.new_context(viewport={'width': 1280, 'height': 720})
        page = await ctx.new_page()

        print('Capturing 1. Home...')
        await page.goto('https://hubstudy.online', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(1000)
        try:
            btn = page.locator('button:has-text( Understand)')
            if await btn.count() > 0:
                await btn.first.click()
                await page.wait_for_timeout(500)
        except Exception:
            pass
        await page.screenshot(path='ss_1_home.png')

        print('Capturing 2. SGPA Calculator...')
        try:
            calc = page.locator('text=SGPA to Percentage')
            if await calc.count() > 0:
                await calc.first.scroll_into_view_if_needed()
                await page.wait_for_timeout(600)
                await page.screenshot(path='ss_2_calculator.png')
        except Exception:
            pass

        print('Capturing 3. Subjects List...')
        await page.goto('https://hubstudy.online/subjects', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(800)
        await page.screenshot(path='ss_3_subjects.png')

        print('Capturing 4. Subject Guide...')
        await page.goto('https://hubstudy.online/subjects/c-programming', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(1000)
        await page.screenshot(path='ss_4_guide.png')

        print('Capturing 4b. MCQ Quiz...')
        try:
            mcq = page.locator('text=Practice Multiple Choice')
            if await mcq.count() > 0:
                await mcq.first.scroll_into_view_if_needed()
                await page.wait_for_timeout(500)
                opt = page.locator('button:has-text(Dennis Ritchie)')
                if await opt.count() > 0:
                    await opt.first.click()
                    await page.wait_for_timeout(400)
                await page.screenshot(path='ss_4b_mcq.png')
        except Exception:
            pass

        print('Capturing 5. Login...')
        await page.goto('https://hubstudy.online/login', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(800)
        await page.screenshot(path='ss_5_login.png')

        print('Capturing 6. Register...')
        await page.goto('https://hubstudy.online/register', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(800)
        await page.screenshot(path='ss_6_register.png')

        print('Capturing 7. Developer...')
        await page.goto('https://hubstudy.online/developer', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(1000)
        await page.screenshot(path='ss_7_developer.png')

        print('Capturing 8. Documents...')
        await page.goto('https://hubstudy.online/documents', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(800)
        await page.screenshot(path='ss_8_documents.png')

        print('Capturing 9. Result...')
        await page.goto('https://hubstudy.online/result', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(800)
        await page.screenshot(path='ss_9_result.png')

        print('Capturing 10. Chatbot on Home...')
        await page.goto('https://hubstudy.online', wait_until='networkidle', timeout=30000)
        try:
            btn = page.locator('button:has-text(Understand)')
            if await btn.count() > 0:
                await btn.first.click()
                await page.wait_for_timeout(300)
            chat_btn = page.locator('button:has-text(💬), button:has-text(Chat), button:has-text(🤖)')
            if await chat_btn.count() > 0:
                await chat_btn.first.click()
                await page.wait_for_timeout(800)
                await page.screenshot(path='ss_10_chatbot.png')
        except Exception as e:
            print('Chatbot exception:', e)

        await browser.close()
        print('ALL SCREENSHOTS CAPTURED!')

asyncio.run(main())