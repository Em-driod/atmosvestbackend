# ATMOS VESTIARY Backend

Backend API for ATMOS VESTIARY - A modern African fashion e-commerce platform.

## Features

- Product management (CRUD operations)
- Order tracking and management
- Business accounting/transactions
- Admin authentication with JWT
- File upload support for product images
- MongoDB database integration

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **File Upload**: Multer
- **Security**: CORS enabled

## Local Development

### Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account or local MongoDB
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your values
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
ADMIN_PASSWORD=your_admin_password
NODE_ENV=development
```

### Running the Server

```bash
# Development mode (with hot reload)
npm run dev

# Production mode
npm run build
npm start

# Seed database with sample products
npm run seed
```

The server will start at `http://localhost:5000`

## API Endpoints

### Public Routes

- `GET /api/public/products` - Get all products

### Admin Routes (Protected)

- `POST /api/admin/login` - Admin login
- `GET /api/admin/products` - Get all products
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/orders` - Get all orders
- `POST /api/admin/orders` - Create order
- `PUT /api/admin/orders/:id` - Update order
- `GET /api/admin/transactions` - Get all transactions
- `POST /api/admin/transactions` - Create transaction

## Project Structure

```
Backend/
├── src/
│   ├── config/
│   │   └── db.ts              # Database connection
│   ├── middleware/
│   │   └── auth.ts            # JWT authentication
│   ├── models/
│   │   ├── Product.ts         # Product schema
│   │   ├── Order.ts           # Order schema
│   │   └── Transaction.ts     # Transaction schema
│   ├── routes/
│   │   ├── adminRoutes.ts     # Admin API routes
│   │   └── publicRoutes.ts    # Public API routes
│   ├── index.ts               # Server entry point
│   └── seed.ts                # Database seeder
├── uploads/                   # Uploaded product images
├── .env                       # Environment variables
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies
└── tsconfig.json              # TypeScript config
```

## Deployment

See [deployment_guide.md](./deployment_guide.md) for detailed instructions on deploying to Render.

## Error Handling

The API includes comprehensive error handling:
- Validation errors return 400 status with field-specific messages
- Authentication errors return 401 status
- Not found errors return 404 status
- Server errors return 500 status with error details

## License

ISC
