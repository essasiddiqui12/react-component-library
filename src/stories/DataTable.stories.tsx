import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { useState } from 'react'
import DataTable from '../components/DataTable'
import type { Column } from '../types'

// Sample data types
interface User {
  id: number
  name: string
  email: string
  role: string
  status: 'active' | 'inactive'
  lastLogin: string
}

interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
  rating: number
}

// Sample data
const sampleUsers: User[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Admin',
    status: 'active',
    lastLogin: '2024-01-15',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'Editor',
    status: 'active',
    lastLogin: '2024-01-14',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    role: 'Viewer',
    status: 'inactive',
    lastLogin: '2024-01-10',
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice.brown@example.com',
    role: 'Editor',
    status: 'active',
    lastLogin: '2024-01-16',
  },
  {
    id: 5,
    name: 'Charlie Wilson',
    email: 'charlie.wilson@example.com',
    role: 'Admin',
    status: 'active',
    lastLogin: '2024-01-13',
  },
]

const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'MacBook Pro',
    category: 'Electronics',
    price: 1299,
    stock: 15,
    rating: 4.8,
  },
  {
    id: 2,
    name: 'iPhone 15',
    category: 'Electronics',
    price: 799,
    stock: 32,
    rating: 4.7,
  },
  {
    id: 3,
    name: 'AirPods Pro',
    category: 'Electronics',
    price: 249,
    stock: 8,
    rating: 4.6,
  },
  {
    id: 4,
    name: 'iPad Air',
    category: 'Electronics',
    price: 599,
    stock: 21,
    rating: 4.5,
  },
]

// Column definitions
const userColumns: Column<User>[] = [
  {
    key: 'name',
    header: 'Name',
    sortable: true,
  },
  {
    key: 'email',
    header: 'Email',
    sortable: true,
  },
  {
    key: 'role',
    header: 'Role',
    sortable: true,
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    render: (value: string) => (
      <span
        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === 'active'
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
            : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
        }`}
      >
        {value}
      </span>
    ),
  },
  {
    key: 'lastLogin',
    header: 'Last Login',
    sortable: true,
    render: (value: string) => new Date(value).toLocaleDateString(),
  },
]

const productColumns: Column<Product>[] = [
  {
    key: 'name',
    header: 'Product Name',
    sortable: true,
  },
  {
    key: 'category',
    header: 'Category',
    sortable: true,
  },
  {
    key: 'price',
    header: 'Price',
    sortable: true,
    align: 'right',
    render: (value: number) => `$${value.toFixed(2)}`,
  },
  {
    key: 'stock',
    header: 'Stock',
    sortable: true,
    align: 'center',
    render: (value: number) => (
      <span
        className={`font-semibold ${
          value < 10
            ? 'text-red-600 dark:text-red-400'
            : value < 20
            ? 'text-yellow-600 dark:text-yellow-400'
            : 'text-green-600 dark:text-green-400'
        }`}
      >
        {value}
      </span>
    ),
  },
  {
    key: 'rating',
    header: 'Rating',
    sortable: true,
    align: 'center',
    render: (value: number) => (
      <div className="flex items-center justify-center">
        <span className="text-yellow-400">★</span>
        <span className="ml-1">{value}</span>
      </div>
    ),
  },
]

const meta = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# DataTable Component

A powerful and flexible data table component with sorting, selection, search, and loading states.

## Features

- **Column Sorting**: Click column headers to sort data in ascending/descending order
- **Row Selection**: Single or multiple row selection with checkbox support
- **Search Functionality**: Built-in search across all columns
- **Loading States**: Show loading spinner while data is being fetched
- **Empty States**: Customizable empty state when no data is available
- **Custom Rendering**: Custom render functions for complex cell content
- **Responsive Design**: Horizontal scroll on small screens
- **Accessibility**: Full keyboard navigation and screen reader support
- **Theme Support**: Light and dark mode compatibility

## Anatomy

The DataTable component consists of:
- Search bar for filtering data
- Table header with sortable columns
- Table body with data rows
- Selection checkboxes (optional)
- Footer with row count and selection info
- Loading and empty state overlays

## Column Configuration

Each column can be configured with:
- \`key\`: The data property to display
- \`header\`: The column header text
- \`sortable\`: Whether the column can be sorted
- \`render\`: Custom render function for cell content
- \`align\`: Text alignment (left, center, right)
- \`width\`: Column width (CSS value)

## Best Practices

### Do's
- Provide clear column headers
- Use custom render functions for complex data
- Implement loading states for async data
- Make important columns sortable
- Provide meaningful empty state messages

### Don'ts
- Don't make every column sortable if it doesn't make sense
- Don't overload the table with too many columns
- Don't forget to handle edge cases (empty data, errors)
- Don't neglect mobile responsiveness
        `,
      },
    },
  },
  argTypes: {
    loading: {
      control: 'boolean',
      description: 'Shows loading state with spinner',
    },
    selectable: {
      control: 'boolean',
      description: 'Enables row selection with checkboxes',
    },
    sortable: {
      control: 'boolean',
      description: 'Enables column sorting globally',
    },
    striped: {
      control: 'boolean',
      description: 'Alternating row background colors',
    },
    hoverable: {
      control: 'boolean',
      description: 'Hover effects on rows',
    },
    emptyMessage: {
      control: 'text',
      description: 'Message shown when no data is available',
    },
  },
  args: {
    data: sampleUsers as any,
    columns: userColumns as any,
    onRowSelect: fn(),
  },
} satisfies Meta<typeof DataTable>

export default meta
type Story = StoryObj<typeof meta>

// Basic Examples
export const Default: Story = {}

export const WithSelection: Story = {
  render: () => {
    const [selectedRows, setSelectedRows] = useState<User[]>([])
    
    return (
      <div>
        <DataTable<User>
          data={sampleUsers}
          columns={userColumns}
          selectable
          onRowSelect={setSelectedRows}
        />
        {selectedRows.length > 0 && (
          <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-md">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              Selected {selectedRows.length} row{selectedRows.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}
      </div>
    )
  },
}

export const LoadingState: Story = {
  render: () => (
    <DataTable<User>
      data={[]}
      columns={userColumns}
      loading
    />
  ),
}

export const EmptyState: Story = {
  render: () => (
    <DataTable<User>
      data={[]}
      columns={userColumns}
      emptyMessage="No users found. Try adjusting your search criteria."
    />
  ),
}

// Product Table Examples
export const ProductTable: Story = {
  render: () => (
    <DataTable<Product>
      data={sampleProducts}
      columns={productColumns}
      selectable
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example with product data showing custom rendering for price, stock levels, and ratings.',
      },
    },
  },
}

// Configuration Examples
export const NoSorting: Story = {
  render: () => (
    <DataTable<User>
      data={sampleUsers}
      columns={userColumns}
      sortable={false}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Table with sorting disabled globally.',
      },
    },
  },
}

export const NoStriping: Story = {
  render: () => (
    <DataTable<User>
      data={sampleUsers}
      columns={userColumns}
      striped={false}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Table without alternating row colors.',
      },
    },
  },
}

export const NoHover: Story = {
  render: () => (
    <DataTable<User>
      data={sampleUsers}
      columns={userColumns}
      hoverable={false}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Table without hover effects on rows.',
      },
    },
  },
}

// Complex Examples
export const InteractiveExample: Story = {
  render: () => {
    const [data, setData] = useState(sampleUsers)
    const [loading, setLoading] = useState(false)
    const [selectedRows, setSelectedRows] = useState<User[]>([])
    
    const refreshData = () => {
      setLoading(true)
      // Simulate API call
      setTimeout(() => {
        setData([...sampleUsers].sort(() => Math.random() - 0.5))
        setLoading(false)
      }, 1500)
    }
    
    const deleteSelected = () => {
      const selectedIds = selectedRows.map(row => row.id)
      setData(data.filter(item => !selectedIds.includes(item.id)))
      setSelectedRows([])
    }
    
    return (
      <div>
        <div className="mb-4 flex gap-2">
          <button
            onClick={refreshData}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Refreshing...' : 'Refresh Data'}
          </button>
          {selectedRows.length > 0 && (
            <button
              onClick={deleteSelected}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Delete Selected ({selectedRows.length})
            </button>
          )}
        </div>
        
        <DataTable<User>
          data={data}
          columns={userColumns}
          loading={loading}
          selectable
          onRowSelect={setSelectedRows}
        />
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive example with refresh and delete functionality.',
      },
    },
  },
}

export const CustomRenderExample: Story = {
  render: () => {
    const customColumns: Column<User>[] = [
      {
        key: 'name',
        header: 'User',
        sortable: true,
        render: (value: string, row: User) => (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              {value.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div className="font-medium text-gray-900 dark:text-white">{value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{row.email}</div>
            </div>
          </div>
        ),
      },
      {
        key: 'role',
        header: 'Role & Status',
        sortable: true,
        render: (value: string, row: User) => (
          <div>
            <div className="font-medium text-gray-900 dark:text-white">{value}</div>
            <span
              className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                row.status === 'active'
                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              }`}
            >
              {row.status}
            </span>
          </div>
        ),
      },
      {
        key: 'lastLogin',
        header: 'Last Activity',
        sortable: true,
        render: (value: string) => {
          const date = new Date(value)
          const now = new Date()
          const diffTime = Math.abs(now.getTime() - date.getTime())
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
          
          return (
            <div>
              <div className="font-medium text-gray-900 dark:text-white">
                {date.toLocaleDateString()}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {diffDays === 1 ? 'Yesterday' : `${diffDays} days ago`}
              </div>
            </div>
          )
        },
      },
    ]
    
    return (
      <DataTable<User>
        data={sampleUsers}
        columns={customColumns}
        selectable
      />
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Example showing custom rendering with avatars, combined columns, and relative dates.',
      },
    },
  },
}

// Large Dataset Example
export const LargeDataset: Story = {
  render: () => {
    // Generate larger dataset
    const largeDataset = Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role: ['Admin', 'Editor', 'Viewer'][i % 3],
      status: ['active', 'inactive'][i % 2] as 'active' | 'inactive',
      lastLogin: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    }))
    
    return (
      <DataTable<User>
        data={largeDataset}
        columns={userColumns}
        selectable
      />
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with 100 rows to demonstrate performance with larger datasets.',
      },
    },
  },
}
