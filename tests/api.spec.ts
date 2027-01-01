
import { test, expect } from '@playwright/test';

test('API_001 - Verify GET products API', async ({ request }) => {

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/products'
    );

    // Verify HTTP status code
    expect(response.status()).toBe(200);

    // Convert response body into JSON
    const body = await response.json();

    // Verify product list is not empty
    expect(body.data.length).toBeGreaterThan(0);

    // Display first product in terminal
    console.log('Product ID:', body.data[0].id);
});


test('API_002 - Verify GET product by valid ID', async ({ request }) => {

    // Retrieve product list
    const listResponse = await request.get(
        'https://api.practicesoftwaretesting.com/products'
    );

    expect(listResponse.status()).toBe(200);

    const body = await listResponse.json();
    expect(body.data.length).toBeGreaterThan(0);

    // Retrieve the first product ID dynamically
    const productId = body.data[0].id;

    console.log('Product ID:', productId);

    // Retrieve individual product details
    const response = await request.get(
        `https://api.practicesoftwaretesting.com/products/${productId}`
    );

    // Verify HTTP status code
    expect(response.status()).toBe(200);

    // Verify returned product ID
    const product = await response.json();
    expect(product.id).toBe(productId);

});


test('API_003 - Verify GET product by invalid ID', async ({ request }) => {

    // Use a non-existing product ID
    const productId = '00000000000000000000000000';

    const response = await request.get(
        `https://api.practicesoftwaretesting.com/products/${productId}`
    );

    // Verify HTTP status code
    expect(response.status()).toBe(404);

});


test('API_004 - Search product by valid keyword', async ({ request }) => {

    const keyword = 'pliers';

    const response = await request.get(
        `https://api.practicesoftwaretesting.com/products/search?q=${keyword}`
    );

    // Verify HTTP status code
    expect(response.status()).toBe(200);

    const body = await response.json();

    // Verify search results are not empty
    expect(body.data.length).toBeGreaterThan(0);

    // Verify each product name contains the keyword
    for (const product of body.data) {
        expect(product.name.toLowerCase()).toContain(keyword);
    }

});


test('API_005 - Search product by invalid keyword', async ({ request }) => {

    const keyword = 'xyznonexistent123';

    const response = await request.get(
        `https://api.practicesoftwaretesting.com/products/search?q=${keyword}`
    );

    // Verify HTTP status code
    expect(response.status()).toBe(200);

    const body = await response.json();

    // Verify search results are empty
    expect(body.data.length).toBe(0);

});


test('API_006 - Verify product response fields and data types', async ({ request }) => {

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/products'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.data.length).toBeGreaterThan(0);

    // Validate each product
    for (const product of body.data) {

        expect(typeof product.id).toBe('string');
        expect(typeof product.name).toBe('string');
        expect(typeof product.price).toBe('number');

        // Verify product name is not empty
        expect(product.name.trim().length).toBeGreaterThan(0);

        // Verify price is greater than zero
        expect(product.price).toBeGreaterThan(0);

    }

});


test('API_007 - POST login with valid credentials', async ({ request }) => {

    const response = await request.post(
        'https://api.practicesoftwaretesting.com/users/login',
        {
            data: {
                email: process.env.TEST_EMAIL!,
                password: process.env.TEST_PASSWORD!
            }
        }
    );

    // Verify HTTP status code
    console.log('Status Code:', response.status());

    if (response.status() !== 200) {
        console.log('Response Body:', await response.text());
    }
    expect(response.status()).toBe(200);

    const body = await response.json();

    // Verify access token is returned
    expect(body.access_token).toBeTruthy();

});


test('API_008 - POST login with invalid credentials', async ({ request }) => {

    const response = await request.post(
        'https://api.practicesoftwaretesting.com/users/login',
        {
            data: {
                email: 'nonexistent@example.com',
                password: 'WrongPassword123!'
            }
        }
    );

    // Verify HTTP status code
    expect(response.status()).toBe(401);

    const body = await response.json();

    // Verify no access token is returned
    expect(body.access_token).toBeUndefined();

});