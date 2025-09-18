import { APIRequestContext, APIResponse } from '@playwright/test';

interface LoginPayload {
  userEmail: string;
  userPassword: string;
}

interface OrderPayload {
  orders: { country: string; productOrderedId: string }[];
}

interface CreateOrderResponse {
  data: {
    message: string;
    orders: string[];
    productName: string[];
  };
  message: string;
}

interface OrderDetails {
  token: string;
  orderId: string;
}

class APIUtils {
  private readonly apiContext: APIRequestContext;
  private readonly loginPayload: LoginPayload;

  constructor(apiContext: APIRequestContext, loginPayload: LoginPayload) {
    this.apiContext = apiContext;
    this.loginPayload = loginPayload;
  }

  async getToken(): Promise<string> {
    const loginResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
      data: this.loginPayload,
    });
    const loginResponseJson = await loginResponse.json();
    const token: string = loginResponseJson.token;
    console.log(token);
    return token;
  }

  async createOrder(orderPayload: OrderPayload): Promise<OrderDetails> {
    const response: OrderDetails = { token: '', orderId: '' };
    response.token = await this.getToken();

    const orderResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
      data: orderPayload,
      headers: {
        authorization: response.token,
        'content-type': 'application/json',
      },
    });

    const orderResponseJson: CreateOrderResponse['data'] = await orderResponse.json();
    console.log(orderResponseJson);
    const orderId: string = orderResponseJson.orders[0];
    response.orderId = orderId;
    return response;
  }
}

export default APIUtils;