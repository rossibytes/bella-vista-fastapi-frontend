# Bella Vista Restaurant Ordering System

# Created by rossibytes

A modern, touch-friendly restaurant ordering system built with React, TypeScript, and Vite. This application allows customers to browse the menu, place orders, and track their order status in real-time.

## 🍽️ What is Bella Vista?

Bella Vista is a digital ordering system designed for restaurants. Customers can:
- Select their table number
- Browse a beautiful menu with images and descriptions
- Add items to their order with custom quantities
- Review their order before placing it
- Track their order status in real-time (received → preparing → ready)
- Cancel orders (only when status is "received")

## 🚀 Features

- **Touch-Friendly Interface**: Designed for easy use on tablets and touch devices
- **Real-Time Order Tracking**: Live updates on order status
- **Beautiful Menu Display**: High-quality food images with detailed descriptions
- **Order Management**: Add, remove, and modify quantities
- **Cancel Orders**: Cancel orders before kitchen preparation begins
- **Responsive Design**: Works on all screen sizes
- **Loading States**: Smooth loading animations and user feedback

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Framework**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Routing**: React Router DOM

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Backend API** running on port 8000 (Python FastAPI + Uvicorn)

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd bella_vista
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:8080`

## 🔌 Backend API Requirements

This application requires a backend API running on **port 8000**. The backend should be a Python FastAPI application with Uvicorn.  This backend has been provided as a separate codebase.

### Required API Endpoints:

#### 1. GET /menu
**Purpose**: Fetch available menu items
**Response Format**:
```json
{
  "menu": [
    "margherita_pizza",
    "caesar_salad", 
    "spaghetti",
    "tomato soup"
  ]
}
```

#### 2. POST /orders
**Purpose**: Create a new order
**Request Format**:
```json
{
  "items": ["caesar_salad", "caesar_salad", "margherita_pizza"],
  "table": 7
}
```
**Response Format**:
```json
{
  "order_id": "a94ddc8d-161a-4fb1-ae14-b7489d1416d7",
  "status": "received",
  "items": ["caesar_salad", "caesar_salad", "margherita_pizza"],
  "table": 7,
  "meal": null
}
```

#### 3. GET /orders/{order_id}
**Purpose**: Get order status
**Response Format**:
```json
{
  "order_id": "a94ddc8d-161a-4fb1-ae14-b7489d1416d7",
  "status": "ready",
  "items": ["caesar_salad", "caesar_salad", "margherita_pizza"],
  "table": 7,
  "meal": ["caesar_salad_plated", "caesar_salad_plated"]
}
```

#### 4. DELETE /orders/{order_id}
**Purpose**: Cancel an order
**Response**: 200 status code on success

### Order Status Flow:
- `received` → `preparing` → `ready`
- Status updates every 10 seconds (simulated)
- Orders can only be cancelled when status is `received`

## 🎯 How to Use

### For Customers:
1. **Select Table**: Choose your table number (1-20)
2. **Browse Menu**: View available items with images and descriptions
3. **Add Items**: Use quantity controls to add items to your order
4. **Review Order**: Check your order details and total
5. **Place Order**: Submit your order to the kitchen
6. **Track Status**: Watch your order progress in real-time
7. **Cancel if Needed**: Cancel orders before kitchen preparation begins

### For Developers:
1. **Start Backend**: Ensure your FastAPI backend is running on port 8000
2. **Start Frontend**: Run `npm run dev` in this directory
3. **Access App**: Open `http://localhost:8080` in your browser
4. **Test Flow**: Select a table, add items, and place an order

## 🏗️ Project Structure

```
bella_vista/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── Welcome.tsx     # Table selection screen
│   │   ├── MenuDisplay.tsx # Menu browsing screen
│   │   ├── OrderReview.tsx # Order review screen
│   │   └── OrderStatus.tsx # Order tracking screen
│   ├── pages/              # Page components
│   ├── services/           # API service layer
│   ├── store/              # Zustand state management
│   ├── types/              # TypeScript type definitions
│   └── assets/             # Images and static files
├── public/                 # Public assets
└── package.json           # Dependencies and scripts
```

## 🔄 API Integration

The application uses a proxy configuration to avoid CORS issues:
- Frontend runs on `http://localhost:8080`
- API calls are proxied to `http://localhost:8000`
- All API endpoints are prefixed with `/api` in the frontend

## 🎨 Customization

### Menu Items:
- Add new items to the `mockMenuData` array in `src/pages/Index.tsx`
- Add corresponding images to `src/assets/`
- Update the `imageMap` in components to include new items

### Styling:
- Uses Tailwind CSS for styling
- Custom animations and transitions
- Responsive design for all screen sizes

## 🚨 Troubleshooting

### Common Issues:

1. **CORS Errors**: Ensure the backend is running on port 8000
2. **Menu Not Loading**: Check that the backend `/menu` endpoint is working
3. **Orders Not Placing**: Verify the backend `/orders` endpoint is functional
4. **Port Conflicts**: If port 8080 is in use, Vite will automatically use the next available port

### Backend Not Running:
If the backend is not available, the application will:
- Show mock menu data
- Allow order placement in "demo mode"
- Display demo order tracking

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check that your backend API is running on port 8000
2. Verify all required API endpoints are implemented
3. Check the browser console for any error messages
4. Ensure Node.js and npm are properly installed

---

**Happy Ordering! 🍽️**