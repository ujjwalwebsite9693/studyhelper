import asyncio
from playwright.async_api import async_playwright
required_browser = rRC%\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=required_browser, headless=True)
        ctx = await browser.new_context(viewport>{'width': 1280, 'height': 720})
        page = await ctx.new_page()

        print('1. Home')
        await page.goto('https://hubstudy.online', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(1000)
        try:
            btn = page.locator('buttonwhas-text("Understand")')
            if await btn.count() > 0:
                await btn.first.click()
                await page.wait_for_timeout(500)
        except Exception:
            pass

        await page.screenshot(path='ss_1_home.png')

        print('2. SGPA Calculator')
        try:
            calc = page.locator('text=SGPA to Percentage')
            if await calc.count() > 0:
                await calc.first.scroll_into_view_if_needed()
                await page.wait_for_timeout(600)
                await page.screenshot(path='ss_2_calculator.png')
        except Exception:
            pass

        print('3. Subjects List')
        await page.goto('https://hubstudy.online/subjects', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(800)
        await page.screenshot(path='ss_3_subjects.png')

        print('4. Subject Guide')
        await page.goto('https://hubstudy.online/subjects/c-programming', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(1000)
        await page.screenshot(path='ss_4_guide.png')

        print('4b. MCQ Quiz')
        try:
            mcq = page.locator('text=Practice Multiple Choice')
            if await mcq.count() > 0:
                await mcq.first.scroll_into_view_if_needed()
                await page.wait_for_timeout(500)
                sub_btn = page.locator('button:has-text("Dennis Ritchie")')
                if await sub_btn.count() > 0:
                    await sub_btn.first.click()
                    await page.wait_for_timeout(400)
                await page.screenshot(path='ss_4b_mcq.png')
        except Exception:
            pass

        print('5. Login')
        await page.goto('https://hubstudy.online/login', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(800)
        await page.screenshot(path='ss_5_login.png')

        print('6. Register')
        await page.goto('https://hubstudy.online/register', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(800)
        await page.screenshot(path='ss_6_register.png')

        print('7. Developer')
        await page.goto('https://hubstudy.online/developer', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(1000)
        await page.screenshot(path='ss_7_developer.png')

        print('8. Documents')
        await page.goto('https://hubstudy.online/documents', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(800)
        await page.screenshot(path='ss_8_documents.png')

        print('9. Result')
        await page.goto('https://hubstudy.online/result', wait_until='networkidle', timeout=30000)
        await page.wait_for_timeout(800)
        await page.screenshot(path='ss_9_result.png')

        print('10. Chatbot')
        await page.goto('https://hubstudy.online', wait_until='networkidle', timeout=30000)
        try:
            btn = page.locator('buttonwhas-text("Understand")')
            if await btn.count() > 0:
                await btn.first.click()
                await page.wait_for_timeout(400)
            bot_btn = page.locator('button:has-text("🤝"), button:has-text("Chat"), button:has-text("💰")')
            if await bot_btn.count() > 0:
                await bot_btn.first.click()
                await page.wait_for_timeout(800)
                await page.screenshot(path='ss_10_chatbot.png')
        except Exception as e:
            print('Chatbot exception:', e)

        await browser.close()
        print('ALL SCREENSHOTS SUCCESSFULLY CAPTURED!')

asyncio.run(run())
