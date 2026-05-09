# Crochet E-commerce Platform

A modern, responsive e-commerce platform built for handmade crochet products with full authentication, inventory management, and order processing capabilities.

## Technology Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Backend**: Supabase (PostgreSQL database)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage for product images
- **Deployment**: Vercel
- **Database**: PostgreSQL with real-time capabilities

## Features

### User Experience
- Responsive design with mobile-first approach
- Product gallery with lazy loading and performance optimization
- Shopping cart with real-time stock management
- Order tracking and history
- User authentication with session persistence
- Custom modal dialogs for confirmations and alerts

### Admin Dashboard
- Secure admin access control
- Product management with image upload
- Inventory tracking and stock management
- Order processing and status updates
- Real-time order notifications

### Technical Features
- Cross-device authentication synchronization
- Secure stock management (stock deducted only on order placement)
- Optimized database queries with nested joins
- Image optimization with lazy loading and async decoding
- Custom confirmation and alert dialogs
- Session management with automatic refresh

```

### Stock Management
- Stock validation on cart operations
- Stock deduction only on order placement
- Prevention of overselling through database constraints
- Real-time stock availability checking

### Data Validation
- Input sanitization on all forms
- SQL injection prevention through parameterized queries
- XSS protection through proper escaping
- Secure file upload validation

## Performance Optimizations

### Database Queries
- Selective field loading to reduce data transfer
- Nested joins to eliminate N+1 query problems
- Optimized indexing for frequent queries
- Connection pooling for efficient resource usage

### Image Loading
- Lazy loading with intersection observer
- Async decoding for non-blocking rendering
- Fetch priority management for critical images
- Responsive image serving with appropriate sizing

### Frontend Optimization
- Minimal DOM manipulation
- Event delegation for efficient event handling
- Debounced search and filter operations
- Optimized re-rendering with virtual scrolling concepts

## API Integration

### Supabase Integration
- Real-time database subscriptions
- File storage for product images
- Authentication with social login support
- Row-level security for data access control

### Custom Functions
- Stock validation RPC functions
- Order processing workflows
- Automated status updates
- Email notification triggers

## Live Application

The application is deployed and accessible at:
https://crochetmi.vercel.app
