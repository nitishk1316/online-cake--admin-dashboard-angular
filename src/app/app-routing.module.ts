import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from 'src/shared/services';

const routes: Routes = [
	{
		path: '',
	  loadChildren: () => import('../routes/home/home.module').then(m => m.HomedModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'types',
	  loadChildren: () => import('../routes/type/type.module').then(m => m.TypeModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'flavours',
	  loadChildren: () => import('../routes/flavour/flavour.module').then(m => m.FlavourModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'occasions',
	  loadChildren: () => import('../routes/occasion/occasion.module').then(m => m.OccasionModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'banners',
	  loadChildren: () => import('../routes/banner/banner.module').then(m => m.BannerModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'deals',
	  loadChildren: () => import('../routes/deal/deal.module').then(m => m.DealModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'coupons',
	  loadChildren: () => import('../routes/coupon/coupon.module').then(m => m.CouponModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'currencies',
	  loadChildren: () => import('../routes/currency/currency.module').then(m => m.CurrencyModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'store-info',
	  loadChildren: () => import('../routes/store-info/store-info.module').then(m => m.StoreInfoModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'delivery-slots',
	  loadChildren: () => import('../routes/delivery-slot/delivery-slot.module').then(m => m.DeliverySlotModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'products',
	  loadChildren: () => import('../routes/product/product.module').then(m => m.ProductModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'out-of-stocks',
	  loadChildren: () => import('../routes/out-of-stock/out-of-stock.module').then(m => m.OutOfStockModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'pages',
	  loadChildren: () => import('../routes/page/page.module').then(m => m.PageModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'pay-methods',
	  loadChildren: () => import('../routes/pay-method/pay-method.module').then(m => m.PayMethodModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'delivery-tax',
	  loadChildren: () => import('../routes/tax-coverage/tax-coverage.module').then(m => m.TaxCoverageModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'profile',
	  loadChildren: () => import('../routes/profile/profile.module').then(m => m.ProfileModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'login',
	  loadChildren: () => import('../routes/login/login.module').then(m => m.LoginModule)
	},
	{
		path: 'forgot-password',
	  loadChildren: () => import('../routes/forgot-password/forgot-password.module').then(m => m.ForgotPasswordModule)
	},
	{
		path: 'reset-password',
	  loadChildren: () => import('../routes/reset-password/reset-password.module').then(m => m.ResetPasswordModule)
	},
	{
		path: 'notifications',
	  loadChildren: () => import('../routes/notification/notification.module').then(m => m.NotificationModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'customers',
	  loadChildren: () => import('../routes/customer/customer.module').then(m => m.CustomerModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'orders',
	  loadChildren: () => import('../routes/order/order.module').then(m => m.OrderModule),
		canActivate: [AuthGuard]
	},
	{
		path: 'delivery',
	  loadChildren: () => import('../routes/delivery/delivery.module').then(m => m.DeliveryModule),
		canActivate: [AuthGuard]
	},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
