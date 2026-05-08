// ========================================
// 第六週作業：電商 API 資料串接練習
// 執行方式：node homework.js
// 環境需求：Node.js 18+（內建 fetch）
// ========================================

// 載入環境變數
require("dotenv").config({ path: ".env" });

// API 設定（從 .env 讀取）
const API_PATH = process.env.API_PATH;
const BASE_URL = "https://livejs-api.hexschool.io";
const ADMIN_TOKEN = process.env.API_KEY;

const URL = `${BASE_URL}/api/livejs/v1/customer/${API_PATH}`

// ========================================
// 任務一：基礎 fetch 練習
// ========================================

/**
 * 1. 取得產品列表
 * 使用 fetch 發送 GET 請求
 * @returns {Promise<Array>} - 回傳 products 陣列
 */
async function getProducts() {
	const response = await fetch(`${URL}/products`);
	const { products } = await response.json();

	return products;
}

/**
 * 2. 取得購物車列表
 * @returns {Promise<Object>} - 回傳 { carts: [...], total: 數字, finalTotal: 數字 }
 */
async function getCart() {
	const response = await fetch(`${URL}/carts`);
	const {
		carts,
		total,
		finalTotal,
	} = await response.json();

	return {
		carts,
		total,
		finalTotal,
	};
}

/**
 * 3. 錯誤處理：當 API 回傳錯誤時，回傳錯誤訊息
 * @returns {Promise<Object>} - 回傳 { success: boolean, data?: [...], error?: string }
 */
async function getProductsSafe() {
	try {
		const response = await fetch(`${URL}/products`);
		const data = await response.json();

		if (!response.ok) {
			throw new Error(data.message);
		}

		return {
			success: true,
			data: data.products,
		};
	} catch (error) {
		return {
			success: false,
			error: error.message
		};
	}
}

// ========================================
// 任務二：POST 請求 - 購物車操作
// ========================================

/**
 * 1. 加入商品到購物車
 * @param {string} productId - 產品 ID
 * @param {number} quantity - 數量
 * @returns {Promise<Object>} - 回傳更新後的購物車資料
 */
async function addToCart(productId, quantity) {
	if (quantity <= 0 || !productId) {
		return {
			success: false,
			error: '無效參數輸入',
		}
	}

	try {
		const response = await fetch(`${URL}/carts`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				data: {
					productId,
					quantity,
				}
			})
		});
		const data = await response.json();

		if (!response.ok) {
			throw new Error(data.message);
		}

		return data;
	} catch (error) {
		return {
			success: false,
			error: error.message,
		}
	}
}

/**
 * 2. 編輯購物車商品數量
 * @param {string} cartId - 購物車項目 ID
 * @param {number} quantity - 新數量
 * @returns {Promise<Object>} - 回傳更新後的購物車資料
 */
async function updateCartItem(cartId, quantity) {
	if (quantity <= 0 || !cartId) {
		return {
			success: false,
			error: '無效參數輸入',
		}
	}

	try {
		const response = await fetch(`${URL}/carts`, {
			method: 'PATCH',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				data: {
					id: cartId,
					quantity,
				}
			})
		});
		const data = await response.json();

		if (!response.ok) {
			throw new Error(data.message);
		}

		return data;
	} catch (error) {
		return {
			success: false,
			error: error.message,
		}
	}
}

/**
 * 3. 刪除購物車特定商品
 * @param {string} cartId - 購物車項目 ID
 * @returns {Promise<Object>} - 回傳更新後的購物車資料
 */
async function removeCartItem(cartId) {
	if (!cartId) {
		return {
			success: false,
			error: '無效參數輸入',
		}
	}

	try {
		const response = await fetch(`${URL}/carts/${cartId}`, {
			method: 'DELETE',
		});
		const data = await response.json();

		if (!response.ok) {
			throw new Error(data.message);
		}

		return data;
	} catch (error) {
		return {
			success: false,
			error: error.message,
		};
	}
}

/**
 * 4. 清空購物車
 * @returns {Promise<Object>} - 回傳清空後的購物車資料
 */
async function clearCart() {
	try {
		const response = await fetch(`${URL}/carts`, {
			method: 'DELETE',
		});
		const data = await response.json();

		if (!response.ok) {
			throw new Error(data.message);
		}

		return data;
	} catch (error) {
		return {
			success: false,
			error: error.message,
		};
	}
}

// ========================================
// HTTP 知識測驗 (額外練習)
// ========================================

/*
請回答以下問題（可以寫在這裡或另外繳交）：

1. HTTP 狀態碼的分類（1xx, 2xx, 3xx, 4xx, 5xx 各代表什麼）
   答：

   1xx 是伺服器已收到請求
   2xx 是請求成功
   3xx 是轉址、重導向，或是有進一步動作
   4xx 是 client 端發生錯誤
   5xx 是 server 端發生錯誤

2. GET、POST、PATCH、PUT、DELETE 的差異
   答：

   GET 取得資料
   POST 新增資料
   PATCH 更新部份資料，所以可傳入部份資料即可
   PUT 更新資料，但需用整筆資料做替換
   DELETE 刪除資料

   idempotence 的有 GET, PUT, DELETE
   不具的有 POST, PATCH（根據實作狀況）

   而 idempotence 指同樣的行為執行一次或多次，對伺服器資源的最終狀態影響是相同的。

3. 什麼是 RESTful API？
   答：

   Representational State Transfer

   運用 HTTP Method 與 資源名稱 形成一種 api 的格式，如 GET /products
*/

// ========================================
// 匯出函式供測試使用
// ========================================
module.exports = {
	API_PATH,
	BASE_URL,
	ADMIN_TOKEN,
	getProducts,
	getCart,
	getProductsSafe,
	addToCart,
	updateCartItem,
	removeCartItem,
	clearCart,
};

// ========================================
// 直接執行測試
// ========================================
if (require.main === module) {
	async function runTests() {
		console.log("=== 第六週作業測試 ===\n");
		console.log("API_PATH:", API_PATH);
		console.log("");

		if (!API_PATH) {
			console.log("請先在 .env 檔案中設定 API_PATH！");
			return;
		}

		// 任務一測試
		console.log("--- 任務一：基礎 fetch ---");
		try {
			const products = await getProducts();
			console.log(
				"getProducts:",
				products ? `成功取得 ${products.length} 筆產品` : "回傳 undefined",
			);
		} catch (error) {
			console.log("getProducts 錯誤:", error.message);
		}

		try {
			const cart = await getCart();
			console.log(
				"getCart:",
				cart ? `購物車有 ${cart.carts?.length || 0} 筆商品` : "回傳 undefined",
			);
		} catch (error) {
			console.log("getCart 錯誤:", error.message);
		}

		try {
			const result = await getProductsSafe();
			console.log(
				"getProductsSafe:",
				result?.success ? "成功" : result?.error || "回傳 undefined",
			);
		} catch (error) {
			console.log("getProductsSafe 錯誤:", error.message);
		}

		console.log("\n=== 測試結束 ===");
		console.log("\n提示：執行 node test.js 進行完整驗證");
	}

	runTests();
}
