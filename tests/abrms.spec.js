const {test , expect } = require('@playwright/test');
test('ABRMS homepage should open successfully',async({page})=>{
        await page.goto('http://127.0.0.1:5500/frontend/index.html');
        await expect(page).toHaveTitle(/AURO BAY RESORT/i);     

        // Enter guest name
        await page.locator('#guestName').fill('Chamy Test Guest');
        // Enter guest phone
        await page.locator('#guestPhone').fill('9876543210');
        // Verify guest name
        await expect(page.locator('#guestName')).toHaveValue('Chamy Test Guest');
        // Verify guest phone 
        await expect(page.locator('#guestPhone')).toHaveValue('9876543210');

});

