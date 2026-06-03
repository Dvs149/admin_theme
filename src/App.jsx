import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { SidebarProvider } from './context/SidebarContext'
import { ToastProvider } from './context/ToastContext'

import AdminLayout from './components/layout/AdminLayout'
import AdminLayoutV2 from './components/layout/AdminLayoutV2'
import AdminLayoutV3 from './components/layout/AdminLayoutV3'
import AdminLayoutV4 from './components/layout/AdminLayoutV4'
import Dashboard from './pages/Dashboard'
import DashboardV2   from './pages/DashboardV2'
import AnalyticsV2   from './pages/analytics/AnalyticsV2'
import AICommandV2   from './pages/v2/AICommandV2'
import LiveMonitorV2 from './pages/v2/LiveMonitorV2'
import V2ComingSoon      from './pages/v2/V2ComingSoon'
import UserManagementV2  from './pages/v2/UserManagementV2'
import OrdersV2          from './pages/v2/OrdersV2'
import ProductsV2        from './pages/v2/ProductsV2'
import ProjectsV2        from './pages/v2/ProjectsV2'
import InfrastructureV2  from './pages/v2/InfrastructureV2'
import FinanceV2         from './pages/v2/FinanceV2'
import ReportsV2         from './pages/v2/ReportsV2'
import SecurityV2        from './pages/v2/SecurityV2'
import SettingsV2        from './pages/v2/SettingsV2'
import ComponentsV2      from './pages/v2/ComponentsV2'
import FormsV2           from './pages/v2/FormsV2'
import TablesV2          from './pages/v2/TablesV2'
import HelpV2            from './pages/v2/HelpV2'
import MessagesV2        from './pages/v2/MessagesV2'
import CalendarV2        from './pages/v2/CalendarV2'
import ContentV2         from './pages/v2/ContentV2'
import {
  Users, Layers, Server, ShoppingCart, DollarSign, Package,
  FileText, Shield, Plug, Settings as SettingsIcon, Calendar,
  MessageSquare, LayoutTemplate, FormInput, Table2, HelpCircle
} from 'lucide-react'
import LoginV2 from './pages/auth/LoginV2'
import LoginV4 from './pages/auth/LoginV4'

// Auth
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import OTPVerify from './pages/auth/OTPVerify'

// Users
import UserList from './pages/users/UserList'
import UserCreate from './pages/users/UserCreate'
import UserRoles from './pages/users/UserRoles'

// Settings
import { SettingsLayout } from './pages/settings/ProfileSettings'
import ProfileSettings from './pages/settings/ProfileSettings'
import SecuritySettings from './pages/settings/SecuritySettings'
import NotificationSettings from './pages/settings/NotificationSettings'
import ApiSettings from './pages/settings/ApiSettings'
import BillingSettings from './pages/settings/BillingSettings'
import IntegrationsSettings from './pages/settings/IntegrationsSettings'
import ThemeSettings from './pages/settings/ThemeSettings'

// Calendar
import CalendarPage from './pages/calendar/CalendarPage'

// Orders
import OrdersPage from './pages/orders/OrdersPage'

// Products & Analytics
import ProductsPage  from './pages/products/ProductsPage'
import AnalyticsPage from './pages/analytics/AnalyticsPage'

// Content
import PostsPage from './pages/content/PostsPage'
import PagesPage from './pages/content/PagesPage'
import MediaPage from './pages/content/MediaPage'

// Messages & Help
import MessagesPage from './pages/messages/MessagesPage'
import HelpPage from './pages/help/HelpPage'
import NotificationsPage from './pages/notifications/NotificationsPage'

// Pages
import FormsPage from './pages/forms/FormsPage'
import ComponentsPage from './pages/components/ComponentsPage'
import TablesPage from './pages/tables/TablesPage'

// Errors
import { NotFound, Forbidden, ServerError, MaintenancePage } from './pages/errors/ErrorPages'

// Placeholder for unbuilt pages
function Placeholder({ title }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/40 rounded-2xl flex items-center justify-center mb-4">
        <span className="text-2xl">🚧</span>
      </div>
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{title}</h2>
      <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">This page is coming soon.</p>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              {/* Auth */}
              <Route path="/auth/login" element={<Login />} />
              <Route path="/auth/register" element={<Register />} />
              <Route path="/auth/forgot-password" element={<ForgotPassword />} />
              <Route path="/auth/otp-verify" element={<OTPVerify />} />
              <Route path="/auth/v2/login" element={<LoginV2 />} />
              <Route path="/auth/v4/login" element={<LoginV4 />} />

              {/* V2 — AI Command Center */}
              <Route path="/v2" element={<AdminLayoutV2 />}>
                <Route index element={<DashboardV2 />} />
                {/* Full pages */}
                <Route path="analytics"    element={<AnalyticsV2 />} />
                <Route path="ai"           element={<AICommandV2 />} />
                <Route path="monitor"      element={<LiveMonitorV2 />} />
                <Route path="users"        element={<UserManagementV2 />} />
                <Route path="orders"       element={<OrdersV2 />} />
                <Route path="products"     element={<ProductsV2 />} />
                <Route path="content"      element={<ContentV2 />} />
                <Route path="calendar"     element={<CalendarV2 />} />
                <Route path="messages"     element={<MessagesV2 />} />
                {/* Coming soon */}
                <Route path="projects"     element={<ProjectsV2 />} />
                <Route path="infra"        element={<InfrastructureV2 />} />
                <Route path="finance"      element={<FinanceV2 />} />
                <Route path="reports"      element={<ReportsV2 />} />
                <Route path="security"     element={<SecurityV2 />} />
                <Route path="integrations" element={<V2ComingSoon icon={Plug}          title="Integrations"        description="Universal integration hub with 200+ pre-built connectors and AI-assisted mapping." features={['200+ connectors','Webhook & event builder','AI field mapping','Real-time sync monitoring','Custom API gateway']} accent="#00c8ff" />} />
                <Route path="settings"     element={<SettingsV2 />} />
                <Route path="components"   element={<ComponentsV2 />} />
                <Route path="forms"        element={<FormsV2 />} />
                <Route path="tables"       element={<TablesV2 />} />
                <Route path="help"         element={<HelpV2 />} />
                <Route path="*"            element={<DashboardV2 />} />
              </Route>

              {/* V3 — Premium Glassmorphism (mirrors V1 functionality 1:1) */}
              <Route path="/v3" element={<AdminLayoutV3 />}>
                <Route index element={<Dashboard />} />

                {/* Users */}
                <Route path="users" element={<UserList />} />
                <Route path="users/create" element={<UserCreate />} />
                <Route path="users/roles" element={<UserRoles />} />

                {/* Content */}
                <Route path="content/posts" element={<PostsPage />} />
                <Route path="content/pages" element={<PagesPage />} />
                <Route path="content/media" element={<MediaPage />} />

                {/* Commerce */}
                <Route path="orders" element={<OrdersPage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="analytics" element={<AnalyticsPage />} />
                <Route path="calendar" element={<CalendarPage />} />
                <Route path="messages" element={<MessagesPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="help" element={<HelpPage />} />

                {/* Dev pages */}
                <Route path="forms" element={<FormsPage />} />
                <Route path="components" element={<ComponentsPage />} />
                <Route path="tables" element={<TablesPage />} />

                {/* Settings */}
                <Route path="settings" element={<SettingsLayout />}>
                  <Route index element={<Navigate to="/v3/settings/profile" replace />} />
                  <Route path="profile" element={<ProfileSettings />} />
                  <Route path="security" element={<SecuritySettings />} />
                  <Route path="notifications" element={<NotificationSettings />} />
                  <Route path="billing" element={<BillingSettings />} />
                  <Route path="api" element={<ApiSettings />} />
                  <Route path="integrations" element={<IntegrationsSettings />} />
                  <Route path="theme" element={<ThemeSettings />} />
                </Route>

                {/* 404 inside layout */}
                <Route path="*" element={<NotFound />} />
              </Route>

              {/* V4 — Space Ship Command Center (mirrors V1 functionality 1:1) */}
              <Route path="/v4" element={<AdminLayoutV4 />}>
                <Route index element={<Dashboard />} />

                {/* Users */}
                <Route path="users" element={<UserList />} />
                <Route path="users/create" element={<UserCreate />} />
                <Route path="users/roles" element={<UserRoles />} />

                {/* Content */}
                <Route path="content/posts" element={<PostsPage />} />
                <Route path="content/pages" element={<PagesPage />} />
                <Route path="content/media" element={<MediaPage />} />

                {/* Commerce */}
                <Route path="orders" element={<OrdersPage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="analytics" element={<AnalyticsPage />} />
                <Route path="calendar" element={<CalendarPage />} />
                <Route path="messages" element={<MessagesPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="help" element={<HelpPage />} />

                {/* Dev pages */}
                <Route path="forms" element={<FormsPage />} />
                <Route path="components" element={<ComponentsPage />} />
                <Route path="tables" element={<TablesPage />} />

                {/* Settings */}
                <Route path="settings" element={<SettingsLayout />}>
                  <Route index element={<Navigate to="/v4/settings/profile" replace />} />
                  <Route path="profile" element={<ProfileSettings />} />
                  <Route path="security" element={<SecuritySettings />} />
                  <Route path="notifications" element={<NotificationSettings />} />
                  <Route path="billing" element={<BillingSettings />} />
                  <Route path="api" element={<ApiSettings />} />
                  <Route path="integrations" element={<IntegrationsSettings />} />
                  <Route path="theme" element={<ThemeSettings />} />
                </Route>

                {/* 404 inside layout */}
                <Route path="*" element={<NotFound />} />
              </Route>

              {/* Error pages (standalone) */}
              <Route path="/403" element={<Forbidden />} />
              <Route path="/500" element={<ServerError />} />
              <Route path="/maintenance" element={<MaintenancePage />} />

              {/* Admin layout */}
              <Route element={<AdminLayout />}>
                <Route path="/" element={<Dashboard />} />

                {/* Users */}
                <Route path="/users" element={<UserList />} />
                <Route path="/users/create" element={<UserCreate />} />
                <Route path="/users/roles" element={<UserRoles />} />

                {/* Content */}
                <Route path="/content/posts" element={<PostsPage />} />
                <Route path="/content/pages" element={<PagesPage />} />
                <Route path="/content/media" element={<MediaPage />} />

                {/* Commerce */}
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route path="/calendar" element={<CalendarPage />} />
                <Route path="/messages" element={<MessagesPage />} />
                <Route path="/notifications" element={<NotificationsPage />} />
                <Route path="/help" element={<HelpPage />} />

                {/* Dev pages */}
                <Route path="/forms" element={<FormsPage />} />
                <Route path="/components" element={<ComponentsPage />} />
                <Route path="/tables" element={<TablesPage />} />

                {/* Settings */}
                <Route path="/settings" element={<SettingsLayout />}>
                  <Route index element={<Navigate to="/settings/profile" replace />} />
                  <Route path="profile" element={<ProfileSettings />} />
                  <Route path="security" element={<SecuritySettings />} />
                  <Route path="notifications" element={<NotificationSettings />} />
                  <Route path="billing" element={<BillingSettings />} />
                  <Route path="api" element={<ApiSettings />} />
                  <Route path="integrations" element={<IntegrationsSettings />} />
                  <Route path="theme" element={<ThemeSettings />} />
                </Route>

                {/* 404 inside layout */}
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </SidebarProvider>
    </ThemeProvider>
  )
}
