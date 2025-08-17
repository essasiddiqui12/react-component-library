# React Component Library

A modern, accessible React component library built with TypeScript, TailwindCSS, and Storybook. This library provides two essential UI components designed for professional web applications with a focus on accessibility, performance, and developer experience.

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd story-book-components
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. View Storybook documentation:
```bash
npm run storybook
```

## Components

This library includes two main components designed for modern web applications:

### InputField

A flexible and accessible input component with multiple variants and states.

**Features:**
- Multiple variants (filled, outlined, ghost)
- Three sizes (small, medium, large)
- Validation states (error, loading)
- Interactive features (password toggle, clear button)
- Full accessibility support
- Dark mode compatibility

**Basic Usage:**
```tsx
import { InputField } from './components'

function MyForm() {
  const [value, setValue] = useState('')
  
  return (
    <InputField
      label="Email Address"
      type="email"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="Enter your email"
      helperText="We'll never share your email"
      required
    />
  )
}
```

### DataTable

A powerful data table component with sorting, selection, and search functionality.

**Features:**
- Column sorting
- Row selection (single/multiple)
- Built-in search functionality
- Loading and empty states
- Custom cell rendering
- Responsive design
- Full accessibility support

**Basic Usage:**
```tsx
import { DataTable } from './components'

const columns = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email', sortable: true },
  { key: 'role', header: 'Role', sortable: false },
]

const data = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
]

function MyTable() {
  return (
    <DataTable
      data={data}
      columns={columns}
      selectable
      onRowSelect={(selectedRows) => console.log(selectedRows)}
    />
  )
}
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run storybook` - Start Storybook development server
- `npm run build-storybook` - Build Storybook for deployment
- `npm run lint` - Run ESLint

### Project Structure

```
src/
├── components/          # React components
│   ├── InputField.tsx   # Input component
│   ├── DataTable.tsx    # Table component
│   └── index.ts         # Component exports
├── stories/             # Storybook stories
│   ├── InputField.stories.tsx
│   └── DataTable.stories.tsx
├── types/               # TypeScript type definitions
│   └── index.ts
├── utils/               # Utility functions
│   └── index.ts
├── App.tsx              # Demo application
├── main.tsx             # Application entry point
└── index.css            # Global styles with TailwindCSS
```

### Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS framework
- **Storybook 8** - Component documentation and testing
- **Vite** - Build tool and development server
- **Lucide React** - Icon library

## Design System

### Color Palette

The components use a carefully crafted color palette with built-in dark mode support:

- **Primary**: Blue tones for interactive elements
- **Gray Scale**: Neutral colors for text and backgrounds
- **Status Colors**: Red for errors, green for success, yellow for warnings

### Typography

The components follow a consistent typography scale:

- **Small**: 14px (0.875rem)
- **Medium**: 16px (1rem) - Default
- **Large**: 18px (1.125rem)

### Spacing

Consistent spacing using TailwindCSS spacing scale (4px increments).

## Accessibility

Our components are built with accessibility in mind:

- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Screen Readers**: Proper ARIA labels, roles, and descriptions
- **Focus Management**: Visible focus indicators and logical tab order
- **Color Contrast**: WCAG 2.1 AA compliant color combinations
- **Semantic HTML**: Proper HTML structure and semantics

### InputField Accessibility Features

- Automatic label association with `htmlFor` and `id`
- ARIA descriptions for helper text and error messages
- Required field indication for screen readers
- Proper input types for better mobile experience

### DataTable Accessibility Features

- Sortable column indication for screen readers
- Row and column headers properly associated
- Selection state clearly communicated
- Keyboard navigation for sorting and selection

## Dark Mode

Both components fully support dark mode through TailwindCSS's dark mode classes. The theme automatically adapts based on the user's system preference or can be manually controlled.

To enable dark mode manually:

```html
<html class="dark">
  <!-- Your app content -->
</html>
```

## Storybook Documentation

Each component includes comprehensive Storybook documentation with:

- **Component Overview**: Description and use cases
- **Props Documentation**: Complete TypeScript interface documentation
- **Interactive Examples**: Live examples with controls
- **Accessibility Guidelines**: Best practices and considerations
- **Design Patterns**: Common usage patterns and variations

Visit the Storybook documentation to explore all available props, states, and variations.

## Testing

The components include interactive tests in Storybook using `@storybook/test`. Run Storybook to see the components in action and test various states and interactions.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Maintain accessibility standards
- Write comprehensive Storybook stories
- Use semantic versioning for releases
- Test components in both light and dark modes

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [TailwindCSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Storybook](https://storybook.js.org/) for component documentation
- [Lucide](https://lucide.dev/) for beautiful icons
- [React](https://reactjs.org/) for the UI library

---

## API Reference

### InputField Props

```typescript
interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'text' | 'password' | 'email' | 'number';
  clearable?: boolean;
  className?: string;
  id?: string;
  name?: string;
  required?: boolean;
  autoComplete?: string;
  autoFocus?: boolean;
  readOnly?: boolean;
  maxLength?: number;
  minLength?: number;
}
```

### DataTable Props

```typescript
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  className?: string;
  emptyMessage?: string;
  pageSize?: number;
  sortable?: boolean;
  striped?: boolean;
  hoverable?: boolean;
}

interface Column<T> {
  key: keyof T;
  header: string;
  sortable?: boolean;
  render?: (value: any, row: T) => React.ReactNode;
  width?: string;
  align?: 'left' | 'center' | 'right';
}
```
