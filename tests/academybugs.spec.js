const { test, expect } = require('@playwright/test');

test.describe('Фінальний набір тестів для AcademyBugs.com', () => {

  //ТЕСТ #1: УСПІШНИЙ ПЕРЕХІД НА СТОРІНКУ ТОВАРУ 
  
test('Перевірка успішного переходу на сторінку товару', async ({ page }) => {
   
 // Крок 1: Відкриваємо сторінку зі списком усіх товарів
    await page.goto('https://academybugs.com/find-bugs/');

    // Крок 2: Знаходимо посилання на товар "DNK Yellow Shoes" і клікаємо на нього
    await page.getByRole('link', { name: 'DNK Yellow Shoes' }).click();

    // Крок 3: Перевіряємо, що ми опинилися на правильній сторінці.
    // Очікуємо, що ПЕРШИЙ заголовок <h1> на новій сторінці буде містити потрібний текст.
    const pageTitle = page.locator('h1').first();
    await expect(pageTitle).toHaveText('DNK Yellow Shoes');
  });

  // ТЕСТ #2: ДОДАВАННЯ ТОВАРУ В КОШИК (зверніть увагу, що лише для прикладу наведене додавання зовсім іншого товару)
  test('Перевірка додавання товару в кошик', async ({ page }) => {
    // Крок 1: Відкриваємо сторінку товару "Blue Tshirt"
    await page.goto('https://academybugs.com/store/blue-tshirt/');

    // Крок 2: Натискаємо на кнопку "ADD TO CART".
    await page.getByRole('button', { name: 'ADD TO CART' }).click();

    // Крок 3: Перевіряємо, що нас перекинуло на сторінку кошика.
    await expect(page).toHaveURL(/.*my-cart/);

    // Крок 4: Перевіряємо, що на сторінці кошика є посилання з точною назвою товару.
    const productInCart = page.getByRole('link', { name: 'Blue Tshirt' });
    await expect(productInCart).toBeVisible();
  });


// ТЕСТ #3: Перевірка коректності перемикання режиму перегляду товарів з 25 на 10 одиниць
test('TC-03 - Перевірка коректності перемикання режиму перегляду товарів з 25 на 10 одиниць', async ({ page }) => {

  // Крок 1: Перейти на сторінку магазину
  await page.goto('https://academybugs.com/store/');

  // Крок 2: Знайти панель налаштування відображення кількості товарів (10, 25, 50)
  const viewPanel = page.locator('.ec_product_page_perpage');
  await expect(viewPanel).toBeVisible();

  // Крок 3: Встановити режим перегляду на "25"
  const view25 = page.locator('.ec_product_page_perpage .ec_selected', { hasText: '25' });
  await expect(view25).toBeVisible();

  // Крок 4: Змінити параметр з "25" на "10"
  const view10 = page.locator('.ec_product_page_perpage a', { hasText: '10' });
  await view10.click();

  // Крок 5: Проаналізувати стабільність завантаження сторінки
  await page.waitForLoadState('load');

  // Очікуваний результат: на сторінці рівно 10 карток товарів
  const products = page.locator('#ec_store_product_list li.ec_product_li');
  await expect(products).toHaveCount(10);

}, { timeout: 60000 });


  // ТЕСТ #4 Перевірка коректності відображення кнопки “Return to Store” у кошику
    test('TC-04 - Відсутність зайвих пробілів у написі кнопки “Return to Store”', async ({ page }) => {

    // Крок 1. Відкрити у браузері сторінку магазину
    await page.goto('https://academybugs.com/store/', { waitUntil: 'domcontentloaded' });

    // Крок 2. Вибрати будь-який товар і перейти на його сторінку
    const firstProduct = page.locator('.ec_product_title a').first();
    await firstProduct.click();

    // Крок 3. Відкрити кошик у правому нижньому кутку
    const cartWidgetButton = page.locator('.ec_cart_widget_button');
    await cartWidgetButton.hover();

    const checkoutButton = page.locator('.ec_cart_widget_minicart_checkout_button');
    await checkoutButton.waitFor({ state: 'visible' });
    await checkoutButton.click();

    // Крок 4. Якщо у кошику є товари, натиснути Clear Cart
    const clearCartButton = page.locator('text=Clear Cart');
    if (await clearCartButton.isVisible()) {
        await clearCartButton.click();
    }

    // Крок 5. Знайти кнопку “Return to Store”
    const returnToStoreBtn = page.locator('a.ec_cart_empty_button.academy-bug');
    await returnToStoreBtn.waitFor({ state: 'visible', timeout: 30000 });

    // Крок 6. Перевірити, чи текст відображається без зайвих пробілів між буквами
    const buttonText = (await returnToStoreBtn.textContent())
        .replace(/\s+/g, ' ')
        .trim();

    await expect(buttonText).toBe('RETURN TO STORE');
    }, { timeout: 60000 });

});
