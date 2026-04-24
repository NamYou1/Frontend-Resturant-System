import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
//   DashboardOutlined,
//   AppstoreOutlined,
//   InboxOutlined,
//   TeamOutlined,
//   UserOutlined,
//   ShoppingCartOutlined,
//   ShopOutlined,
//   DollarOutlined,
//   BarChartOutlined,
//   FileTextOutlined,
//   SettingOutlined,
//   DatabaseOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Layout, Menu, theme, Typography, Button, Tooltip } from "antd";

const { Header, Content, Footer, Sider } = Layout;

type MenuItem = Required<MenuProps>["items"][number];

// const menuItems: MenuItem[] = [
//   {
//     key: "/",
//     icon: <DashboardOutlined />,
//     label: "Dashboard",
//   },
//   {
//     key: "/categories",
//     icon: <AppstoreOutlined />,
//     label: "Categories",
//   },
//   {
//     key: "/products",
//     icon: <InboxOutlined />,
//     label: "Products",
//   },
//   {
//     key: "/suppliers",
//     icon: <ShopOutlined />,
//     label: "Suppliers",
//   },
//   {
//     key: "/customers",
//     icon: <TeamOutlined />,
//     label: "Customers",
//   },
//   {
//     key: "/sellers",
//     icon: <UserOutlined />,
//     label: "Sellers",
//   },
//   {
//     key: "purchases-group",
//     icon: <ShoppingCartOutlined />,
//     label: "Transactions",
//     children: [
//       { key: "/purchases", label: "Purchases" },
//       { key: "/sales", label: "Sales" },
//     ],
//   },
//   {
//     key: "/stocks",
//     icon: <DatabaseOutlined />,
//     label: "Stocks",
//   },
//   {
//     key: "finance-group",
//     icon: <DollarOutlined />,
//     label: "Finance",
//     children: [
//       { key: "/invoices", label: "Invoices" },
//       { key: "/payments", label: "Payments" },
//     ],
//   },
//   {
//     key: "/reports",
//     icon: <BarChartOutlined />,
//     label: "Reports",
//   },
//   {
//     key: "admin-group",
//     icon: <SettingOutlined />,
//     label: "Admin",
//     children: [
//       { key: "/admin/users", label: "Users" },
//     ],
//   },
//   {
//     key: "/audit-logs",
//     icon: <FileTextOutlined />,
//     label: "Audit Logs",
//   },
// ];

const RootLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const currentYear = new Date().getFullYear();

  const onMenuClick: MenuProps["onClick"] = ({ key }) => {
    if (!key.endsWith("-group")) {
      navigate(key);
    }
  };

//   const handleLogout = () => {
//     logout();
//     navigate("/login", { replace: true });
//   };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        style={{
          overflow: "auto",
          height: "100vh",
          position: "sticky",
          insetInlineStart: 0,
          top: 0,
          scrollbarWidth: "thin",
          scrollbarGutter: "stable",
        }}
      >
        <div
          style={{
            height: 48,
            margin: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography.Title
            level={4}
            style={{ color: "#fff", margin: 0, whiteSpace: "nowrap" }}
          >
            {collapsed ? "POS" : "Restaurant POS"}
          </Typography.Title>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          defaultOpenKeys={["purchases-group", "finance-group", "admin-group"]}
        //   items={}
          onClick={onMenuClick}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            padding: "0 24px",
            background: colorBgContainer,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <Tooltip title="Logout">
            <Button
              type="text"
              icon={<LogoutOutlined />}
            //   onClick={handleLogout}
            />
          </Tooltip>
        </Header>
        <Content style={{ margin: "24px 16px 0", overflow: "initial" }}>
          <div
            style={{
              padding: 24,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
              minHeight: "calc(100vh - 160px)",
            }}
          >
            <Outlet />
          </div>
        </Content>
        <Footer style={{ textAlign: "center" }}>
          Demo POS ©{currentYear}
        </Footer>
      </Layout>
    </Layout>
  );
};

export default RootLayout;