import { locator } from '@qavajs/playwright';

export default class App {
  UsernameInput = locator('#user-name');
  PasswordInput = locator('#password');
  LoginButton = locator('#login-button');
  ErrorMessage = locator('div.error');
  AppLogo = locator('.app_logo');
  Product = locator.template(text => `.inventory_item:has-text("${text}")`).as(Product);
  CartButton = locator('a.shopping_cart_link');
  CartBadge = locator('.shopping_cart_badge');
  CartItems = locator('.cart_item');
  CartItem = locator.template(text => `.cart_item:has-text("${text}")`).as(CartItem);
  CheckoutButton = locator('#checkout');
  CheckoutFirstName = locator('#first-name');
  CheckoutLastName = locator('#last-name');
  CheckoutPostalCode = locator('#postal-code');
  ContinueButton = locator('#continue');
  SummaryTotal = locator('.summary_total_label');
  FinishButton = locator('#finish');
  CompleteOrderHeader = locator('.complete-header');
  MenuButton = locator('button#react-burger-menu-btn');
  BurgerMenu = locator('.bm-menu').as(Menu);
  SapLaptopsCategory = locator.native(({ parent }) =>
    parent.getByRole('listitem', { name: 'Open category Laptops' })
  );
  SapProductITelOFlexTopI4000 = locator.native(({ parent }) =>
    parent.getByRole('link', { name: 'Object Identifier ITelO FlexTop I4000' })
  );
  SapProductPrice = locator.native(({ parent }) =>
    parent
      .getByRole('main', { name: 'Product Description' })
      .getByText('799,00', { exact: true })
  );
  SapAddToCartButton = locator.native(({ parent }) =>
    parent.getByRole('button', { name: 'Add to Cart' })
  );
  SapShowShoppingCartButton = locator.native(({ parent }) =>
    parent
      .getByRole('region', { name: 'Product Header' })
      .getByRole('button', { name: 'Show Shopping Cart' })
  );
  SapProceedButton = locator.native(({ parent }) =>
    parent.getByRole('button', { name: 'Proceed' })
  );
  SapStep2Button = locator.native(({ parent }) =>
    parent.getByRole('button', { name: 'Step 2' })
  );
  SapStep3Button = locator.native(({ parent }) =>
    parent.getByRole('button', { name: 'Step 3' })
  );
  SapCardholdersName = locator.native(({ parent }) =>
    parent.getByRole('textbox', { name: "Cardholder's Name" })
  );
  SapCardNumber = locator.native(({ parent }) =>
    parent.getByRole('textbox', { name: 'Card Number' })
  );
  SapSecurityCode = locator.native(({ parent }) =>
    parent.getByRole('textbox', { name: 'Security Code' })
  );
  SapExpirationDate = locator.native(({ parent }) =>
    parent.getByRole('textbox', { name: 'Expiration Date (MM/YYYY)' })
  );
  SapStep4Button = locator.native(({ parent }) =>
    parent.getByRole('button', { name: 'Step 4' })
  );
  SapAddress = locator.native(({ parent }) =>
    parent.getByRole('textbox', { name: 'Address' })
  );
  SapCity = locator.native(({ parent }) =>
    parent.getByRole('textbox', { name: 'City' })
  );
  SapZipCode = locator.native(({ parent }) =>
    parent.getByRole('textbox', { name: 'Zip Code' })
  );
  SapCountry = locator.native(({ parent }) =>
    parent.getByRole('textbox', { name: 'Country' })
  );
  SapNote = locator.native(({ parent }) =>
    parent.getByRole('textbox', { name: 'Note' })
  );
  SapStep5Button = locator.native(({ parent }) =>
    parent.getByRole('button', { name: 'Step 5' })
  );
  SapOrderSummaryButton = locator.native(({ parent }) =>
    parent.getByRole('button', { name: 'Order Summary' })
  );
  SapOrderSummaryTotal = locator.native(({ parent }) =>
    parent.getByRole('heading', { name: 'Total: 799,00 EUR' })
  );
  SapSubmitButton = locator.native(({ parent }) =>
    parent.getByRole('button', { name: 'Submit' })
  );
  SapConfirmationYesButton = locator.native(({ parent }) =>
    parent.getByRole('button', { name: 'Yes' })
  );
  SapOrderCompletedMessage = locator.native(({ parent }) =>
    parent.getByRole('heading', { name: 'Thank you for your order!' })
  );
}

class Product {
  Price = locator('.inventory_item_price');
  AddToCart = locator('[data-test^=add-to-cart]');
}

class CartItem {
  Title = locator('.inventory_item_name');
  Price = locator('.inventory_item_price');
  Remove = locator('[data-test^=remove]');
  UsernameInput = locator('#user-name');
  PasswordInput = locator('#password');
  LoginButton = locator('#login-button');
  AppLogo = locator('.app_logo');
}

class Menu {
  LogoutButton = locator('a#logout_sidebar_link');
}
