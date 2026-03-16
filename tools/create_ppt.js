const pptxgen = require('pptxgenjs');

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'Smart DM Team';
pptx.company = 'Smart DM';
pptx.subject = 'Smart DM Order Tracking System';
pptx.title = 'Smart DM Project Presentation';
pptx.theme = {
  headFontFace: 'Calibri',
  bodyFontFace: 'Calibri',
  lang: 'en-IN',
};

const COLORS = {
  primary: 'B78BE8',
  primaryDark: '8E63C9',
  light: 'F6F2FB',
  text: '2D1F43',
  muted: '7B6D92',
  white: 'FFFFFF',
  success: '2A9D8F',
  warn: 'C33A63',
};

function addHeader(slide, title, subtitle = '') {
  slide.background = { color: COLORS.light };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.33, h: 0.7, fill: { color: COLORS.primary } , line: {color: COLORS.primary}});
  slide.addText(title, { x: 0.5, y: 0.15, w: 12.3, h: 0.35, color: COLORS.white, bold: true, fontSize: 20 });
  if (subtitle) {
    slide.addText(subtitle, { x: 0.5, y: 0.85, w: 12.3, h: 0.4, color: COLORS.muted, fontSize: 12 });
  }
}

// 1. Title
{
  const slide = pptx.addSlide();
  slide.background = { color: COLORS.light };
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.7, y: 1.0, w: 12.0, h: 4.8,
    fill: { color: COLORS.white },
    line: { color: 'E8DDF6', pt: 1 },
    radius: 0.08,
  });
  slide.addText('Smart DM Order Tracking System', {
    x: 1.1, y: 2.0, w: 11.2, h: 0.8,
    color: COLORS.primaryDark, bold: true, fontSize: 36, align: 'center'
  });
  slide.addText('Instagram Seller Business Management App', {
    x: 1.1, y: 3.0, w: 11.2, h: 0.5,
    color: COLORS.text, fontSize: 18, align: 'center'
  });
  slide.addText('Final Year Project Presentation', {
    x: 1.1, y: 3.8, w: 11.2, h: 0.4,
    color: COLORS.muted, fontSize: 14, align: 'center'
  });
}

// 2. Problem + Objectives
{
  const s = pptx.addSlide();
  addHeader(s, 'Problem Statement & Objectives');
  s.addText('Problem', { x: 0.7, y: 1.4, w: 5.8, h: 0.4, bold: true, color: COLORS.primaryDark, fontSize: 18 });
  s.addText([
    { text: 'Instagram small sellers manage orders manually in chats/spreadsheets.' },
    { text: ' Order tracking, payments, and profit visibility become difficult as orders increase.' },
  ], { x: 0.8, y: 1.9, w: 5.8, h: 1.3, color: COLORS.text, fontSize: 13, bullet: { indent: 16 } });

  s.addText('Objectives', { x: 6.9, y: 1.4, w: 5.8, h: 0.4, bold: true, color: COLORS.primaryDark, fontSize: 18 });
  const objectives = [
    'Manage complete order lifecycle in one app',
    'Enable customer self-tracking by Order ID',
    'Track payments, sales, cost and profit',
    'Provide simple visual dashboards for decisions',
  ];
  s.addText(objectives.map(t => ({ text: t })), {
    x: 7.0, y: 1.9, w: 5.7, h: 2.3, color: COLORS.text, fontSize: 13, bullet: { indent: 16 }
  });
}

// 3. System Architecture
{
  const s = pptx.addSlide();
  addHeader(s, 'System Architecture');

  s.addShape(pptx.ShapeType.roundRect, { x: 0.8, y: 1.5, w: 3.7, h: 1.4, fill: { color: 'EFE6FC' }, line: { color: 'DCCAF5' } });
  s.addText('Frontend\nReact Native (Web + Mobile)', { x: 1.0, y: 1.8, w: 3.3, h: 0.9, align: 'center', color: COLORS.text, bold: true, fontSize: 13 });

  s.addShape(pptx.ShapeType.chevron, { x: 4.8, y: 1.95, w: 1.1, h: 0.5, fill: { color: COLORS.primary }, line: { color: COLORS.primary } });

  s.addShape(pptx.ShapeType.roundRect, { x: 6.1, y: 1.5, w: 3.2, h: 1.4, fill: { color: 'EFE6FC' }, line: { color: 'DCCAF5' } });
  s.addText('Backend\nNode.js + Express API', { x: 6.3, y: 1.8, w: 2.8, h: 0.9, align: 'center', color: COLORS.text, bold: true, fontSize: 13 });

  s.addShape(pptx.ShapeType.chevron, { x: 9.6, y: 1.95, w: 1.1, h: 0.5, fill: { color: COLORS.primary }, line: { color: COLORS.primary } });

  s.addShape(pptx.ShapeType.roundRect, { x: 10.9, y: 1.5, w: 1.6, h: 1.4, fill: { color: 'EFE6FC' }, line: { color: 'DCCAF5' } });
  s.addText('MongoDB', { x: 11.05, y: 2.0, w: 1.3, h: 0.4, align: 'center', color: COLORS.text, bold: true, fontSize: 12 });

  s.addText('Main Modules', { x: 0.8, y: 3.4, w: 3.0, h: 0.4, bold: true, color: COLORS.primaryDark, fontSize: 16 });
  s.addText([
    { text: 'Seller Authentication' },
    { text: ' Order Management (CRUD)' },
    { text: ' Customer Order Tracking' },
    { text: ' Revenue & Business Dashboard' },
    { text: ' Inventory Investment Tracking' },
  ], { x: 0.9, y: 3.8, w: 6.1, h: 2.0, color: COLORS.text, fontSize: 12, bullet: { indent: 16 } });

  s.addText('Security & Access', { x: 7.0, y: 3.4, w: 3.0, h: 0.4, bold: true, color: COLORS.primaryDark, fontSize: 16 });
  s.addText([
    { text: 'JWT based seller login sessions' },
    { text: ' Protected seller endpoints' },
    { text: ' Public customer tracking endpoint' },
  ], { x: 7.1, y: 3.8, w: 5.5, h: 1.4, color: COLORS.text, fontSize: 12, bullet: { indent: 16 } });
}

// 4. Seller Features
{
  const s = pptx.addSlide();
  addHeader(s, 'Seller Features Implemented');
  const items = [
    'Seller registration/login with business profile',
    'Dashboard: today orders, delivered, pending payments, revenue visuals',
    'Create order with pricing, payment status and delivery details',
    'Auto-generated unique Order ID',
    'All orders list with edit/delete options',
    'Revenue page with investment, sales, cost, net profit and stock value',
    'Account page with editable profile details',
  ];
  s.addText(items.map(t => ({ text: t })), {
    x: 0.9, y: 1.4, w: 11.8, h: 4.8,
    color: COLORS.text, fontSize: 15, bullet: { indent: 18 }
  });
}

// 5. Customer Tracking
{
  const s = pptx.addSlide();
  addHeader(s, 'Customer Tracking Module');
  s.addText('Implemented Flow', { x: 0.8, y: 1.4, w: 3, h: 0.4, bold: true, color: COLORS.primaryDark, fontSize: 16 });
  s.addText([
    { text: 'Enter Order ID / Courier Tracking ID' },
    { text: ' Click Check Status' },
    { text: ' View order details + payment status' },
    { text: ' View timeline: Confirmed ? Packed ? Shipped ? Delivered' },
    { text: ' View date for each stage' },
  ], {
    x: 0.9, y: 1.9, w: 6.2, h: 2.8, color: COLORS.text, fontSize: 13, bullet: { indent: 16 }
  });

  s.addShape(pptx.ShapeType.roundRect, { x: 7.3, y: 1.7, w: 5.2, h: 3.8, fill: { color: 'FFFFFF' }, line: { color: 'E8DDF6' } });
  s.addText('Tracking UX Highlights', { x: 7.6, y: 2.0, w: 4.6, h: 0.4, bold: true, color: COLORS.primaryDark, fontSize: 14 });
  s.addText('• Progress bar\n• Timeline dots and stage dates\n• Clear invalid ID message\n• Back to Home button', {
    x: 7.6, y: 2.5, w: 4.5, h: 2.4, color: COLORS.text, fontSize: 12
  });
}

// 6. Data Model
{
  const s = pptx.addSlide();
  addHeader(s, 'Database Design (MongoDB)');

  s.addText('Collections', { x: 0.8, y: 1.2, w: 3, h: 0.4, bold: true, color: COLORS.primaryDark, fontSize: 16 });
  s.addText('1) sellers\n2) orders\n3) inventory', { x: 0.9, y: 1.7, w: 3, h: 1.4, color: COLORS.text, fontSize: 13 });

  s.addShape(pptx.ShapeType.roundRect, { x: 4.0, y: 1.3, w: 4.2, h: 2.0, fill: { color: 'FFFFFF' }, line: { color: 'E8DDF6' } });
  s.addText('orders (key fields)', { x: 4.2, y: 1.5, w: 3.8, h: 0.4, bold: true, color: COLORS.primaryDark, fontSize: 13 });
  s.addText('orderId, customerName, productName, quantity, price, paymentStatus, orderStatus, totalAmount, total_cost, profit, statusDates', {
    x: 4.2, y: 1.9, w: 3.8, h: 1.2, color: COLORS.text, fontSize: 10
  });

  s.addShape(pptx.ShapeType.roundRect, { x: 8.7, y: 1.3, w: 4.2, h: 2.0, fill: { color: 'FFFFFF' }, line: { color: 'E8DDF6' } });
  s.addText('inventory (key fields)', { x: 8.9, y: 1.5, w: 3.8, h: 0.4, bold: true, color: COLORS.primaryDark, fontSize: 13 });
  s.addText('product_name, quantity_bought, cost_per_unit, total_investment', {
    x: 8.9, y: 1.9, w: 3.8, h: 1.2, color: COLORS.text, fontSize: 10
  });

  s.addText('Core Business Calculations', { x: 0.8, y: 3.7, w: 4.5, h: 0.4, bold: true, color: COLORS.primaryDark, fontSize: 16 });
  s.addText('Total Sales = quantity × selling price\nTotal Cost = quantity × purchase price\nProfit = total sales - total cost\nRemaining Stock = bought - sold\nRemaining Stock Value = remaining × cost/unit', {
    x: 0.9, y: 4.2, w: 11.8, h: 1.6, color: COLORS.text, fontSize: 12
  });
}

// 7. Revenue Dashboard
{
  const s = pptx.addSlide();
  addHeader(s, 'Business Dashboard & Revenue Page');

  s.addText('KPI Cards', { x: 0.8, y: 1.2, w: 2, h: 0.3, bold: true, color: COLORS.primaryDark, fontSize: 14 });
  s.addText('• Total Investment\n• Total Sales\n• Net Profit\n• Remaining Stock Value\n• Pending Payments', {
    x: 0.9, y: 1.6, w: 3.8, h: 2.0, color: COLORS.text, fontSize: 12
  });

  s.addText('Breakdown Sections', { x: 4.8, y: 1.2, w: 3, h: 0.3, bold: true, color: COLORS.primaryDark, fontSize: 14 });
  s.addText('• Product-wise investment details\n• Order-wise sales details\n• Remaining item-wise stock details\n• Expand/Collapse view for clarity', {
    x: 4.9, y: 1.6, w: 4.0, h: 2.0, color: COLORS.text, fontSize: 12
  });

  s.addText('Visualizations', { x: 9.0, y: 1.2, w: 2, h: 0.3, bold: true, color: COLORS.primaryDark, fontSize: 14 });
  s.addText('• Monthly sales line trend\n• Paid vs pending doughnut\n• Investment recovered progress bar', {
    x: 9.1, y: 1.6, w: 3.6, h: 2.0, color: COLORS.text, fontSize: 12
  });

  // sample line chart
  s.addChart(pptx.ChartType.line, [
    { name: 'Sales', labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'], values: [1200, 1800, 2200, 2100, 2600, 3000] },
  ], {
    x: 0.9, y: 3.9, w: 5.8, h: 2.4,
    catAxisLabelRotate: 0,
    showLegend: false,
    lineSize: 3,
    chartColors: [COLORS.primary],
  });

  // sample bar for recovered
  s.addShape(pptx.ShapeType.roundRect, { x: 7.2, y: 4.0, w: 5.3, h: 0.4, fill: { color: 'E9DDF8' }, line: { color: 'E9DDF8' }, radius: 0.1 });
  s.addShape(pptx.ShapeType.roundRect, { x: 7.2, y: 4.0, w: 3.5, h: 0.4, fill: { color: COLORS.success }, line: { color: COLORS.success }, radius: 0.1 });
  s.addText('Investment Recovered: 66%', { x: 7.2, y: 4.5, w: 5.3, h: 0.3, color: COLORS.text, fontSize: 12, bold: true });

  // paid vs pending doughnut chart sample
  s.addChart(pptx.ChartType.doughnut, [
    { name: 'Payments', labels: ['Paid', 'Pending'], values: [70, 30] },
  ], {
    x: 8.0, y: 4.9, w: 3.6, h: 1.4,
    showLegend: true,
    legendPos: 'b',
    chartColors: [COLORS.success, COLORS.warn],
    holeSize: 55,
  });
}

// 8. API Endpoints
{
  const s = pptx.addSlide();
  addHeader(s, 'REST API Endpoints (Implemented)');
  s.addText('Authentication', { x: 0.8, y: 1.3, w: 2.5, h: 0.3, bold: true, color: COLORS.primaryDark, fontSize: 14 });
  s.addText('POST /api/auth/register\nPOST /api/auth/login\nGET /api/auth/me\nPUT /api/auth/profile', {
    x: 0.9, y: 1.7, w: 5.5, h: 1.6, color: COLORS.text, fontSize: 12
  });

  s.addText('Orders', { x: 6.6, y: 1.3, w: 2.5, h: 0.3, bold: true, color: COLORS.primaryDark, fontSize: 14 });
  s.addText('GET /api/orders\nPOST /api/orders\nPUT /api/orders/:id\nDELETE /api/orders/:id\nGET /api/orders/track/:orderId', {
    x: 6.7, y: 1.7, w: 5.8, h: 1.9, color: COLORS.text, fontSize: 12
  });

  s.addText('Analytics & Inventory', { x: 0.8, y: 3.8, w: 3.5, h: 0.3, bold: true, color: COLORS.primaryDark, fontSize: 14 });
  s.addText('GET /api/analytics/dashboard\nGET /api/analytics/revenue\nGET /api/analytics/inventory\nPOST /api/analytics/inventory\nDELETE /api/analytics/inventory/:id', {
    x: 0.9, y: 4.2, w: 5.8, h: 2.0, color: COLORS.text, fontSize: 12
  });
}

// 9. Testing & Validation
{
  const s = pptx.addSlide();
  addHeader(s, 'Validation & Current Status');
  s.addText([
    { text: 'Backend app boots successfully (Express + Mongo models loaded)' },
    { text: ' Seller and customer flows tested on web mode' },
    { text: ' Order creation/edit/deletion is functional' },
    { text: ' Revenue dashboard calculations integrated with MongoDB data' },
    { text: ' Tracking supports Order ID and courier tracking ID' },
  ], {
    x: 0.9, y: 1.4, w: 11.5, h: 3.0, color: COLORS.text, fontSize: 14, bullet: { indent: 16 }
  });
  s.addText('Theme & UI', { x: 0.9, y: 4.8, w: 2.5, h: 0.3, bold: true, color: COLORS.primaryDark, fontSize: 14 });
  s.addText('Updated app-wide primary color to #B78BE8\nClean cards, soft spacing, simple charts for final-year presentation.', {
    x: 0.9, y: 5.2, w: 10.8, h: 1.0, color: COLORS.text, fontSize: 12
  });
}

// 10. Future Scope
{
  const s = pptx.addSlide();
  addHeader(s, 'Future Scope');
  s.addText([
    { text: 'Password reset via email OTP' },
    { text: 'Role-based admin panel and multi-seller support' },
    { text: 'Invoice generation and WhatsApp order updates' },
    { text: 'Image upload for products and payment proof' },
    { text: 'Deployment on cloud + mobile production build' },
  ], {
    x: 0.9, y: 1.6, w: 11.5, h: 3.4, color: COLORS.text, fontSize: 14, bullet: { indent: 16 }
  });
  s.addText('Thank You', { x: 0.9, y: 5.5, w: 11.2, h: 0.6, align: 'center', color: COLORS.primaryDark, bold: true, fontSize: 30 });
}

pptx.writeFile({ fileName: 'C:/SmartDM/SmartDM_Project_Presentation.pptx' })
  .then(() => {
    console.log('ppt-created');
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });