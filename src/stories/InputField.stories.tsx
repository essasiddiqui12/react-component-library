import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { useState } from 'react'
import InputField from '../components/InputField'

const meta = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# InputField Component

A flexible and accessible input component with validation states, multiple variants, and built-in features like password toggle and clear button.

## Features

- **Multiple Variants**: Filled, outlined, and ghost styles
- **Three Sizes**: Small, medium, and large
- **Validation States**: Error and loading states with appropriate visual feedback
- **Accessibility**: Full ARIA support, keyboard navigation, and screen reader compatibility
- **Interactive Features**: Password toggle, clear button, and loading indicator
- **Theme Support**: Light and dark mode compatibility
- **TypeScript**: Full type safety with comprehensive prop interfaces

## Anatomy

The InputField component consists of:
- Label (optional)
- Input field with variant styling
- Helper text or error message
- Interactive icons (clear, password toggle, loading spinner)
- Focus and validation state indicators

## Best Practices

### Do's
- Always provide a label for accessibility
- Use appropriate input types (email, password, etc.)
- Provide helpful error messages
- Use loading state for async validation
- Keep placeholder text concise and helpful

### Don'ts
- Don't rely solely on placeholder text for labels
- Don't use vague error messages
- Don't make required fields unclear
- Don't override focus styles without proper alternatives
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['filled', 'outlined', 'ghost'],
      description: 'Visual style variant of the input field',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the input field',
    },
    type: {
      control: 'select',
      options: ['text', 'password', 'email', 'number'],
      description: 'HTML input type',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the input field',
    },
    invalid: {
      control: 'boolean',
      description: 'Shows error state styling',
    },
    loading: {
      control: 'boolean',
      description: 'Shows loading spinner',
    },
    clearable: {
      control: 'boolean',
      description: 'Shows clear button when input has value',
    },
    required: {
      control: 'boolean',
      description: 'Marks the field as required',
    },
  },
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof InputField>

export default meta
type Story = StoryObj<typeof meta>

// Interactive wrapper for stories that need state
const InteractiveWrapper = (args: any) => {
  const [value, setValue] = useState(args.value || '')
  
  return (
    <InputField
      {...args}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}

// Basic Examples
export const Default: Story = {
  args: {
    label: 'Default Input',
    placeholder: 'Enter text here...',
  },
  render: InteractiveWrapper,
}

export const WithHelperText: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    helperText: 'We\'ll never share your email with anyone else.',
    type: 'email',
  },
  render: InteractiveWrapper,
}

export const Required: Story = {
  args: {
    label: 'Full Name',
    placeholder: 'Enter your full name',
    required: true,
    helperText: 'This field is required',
  },
  render: InteractiveWrapper,
}

// Variants
export const Filled: Story = {
  args: {
    label: 'Filled Variant',
    placeholder: 'Filled input style',
    variant: 'filled',
    helperText: 'This is the filled variant',
  },
  render: InteractiveWrapper,
}

export const Outlined: Story = {
  args: {
    label: 'Outlined Variant',
    placeholder: 'Outlined input style',
    variant: 'outlined',
    helperText: 'This is the outlined variant (default)',
  },
  render: InteractiveWrapper,
}

export const Ghost: Story = {
  args: {
    label: 'Ghost Variant',
    placeholder: 'Ghost input style',
    variant: 'ghost',
    helperText: 'This is the ghost variant',
  },
  render: InteractiveWrapper,
}

// Sizes
export const Small: Story = {
  args: {
    label: 'Small Size',
    placeholder: 'Small input',
    size: 'sm',
    helperText: 'This is a small input field',
  },
  render: InteractiveWrapper,
}

export const Medium: Story = {
  args: {
    label: 'Medium Size',
    placeholder: 'Medium input',
    size: 'md',
    helperText: 'This is a medium input field (default)',
  },
  render: InteractiveWrapper,
}

export const Large: Story = {
  args: {
    label: 'Large Size',
    placeholder: 'Large input',
    size: 'lg',
    helperText: 'This is a large input field',
  },
  render: InteractiveWrapper,
}

// States
export const ErrorState: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    value: 'invalid-email',
    invalid: true,
    errorMessage: 'Please enter a valid email address',
  },
  render: InteractiveWrapper,
}

export const LoadingState: Story = {
  args: {
    label: 'Username',
    placeholder: 'Check availability...',
    value: 'checking-username',
    loading: true,
    helperText: 'Checking username availability...',
  },
  render: InteractiveWrapper,
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    placeholder: 'This input is disabled',
    value: 'Cannot edit this',
    disabled: true,
    helperText: 'This field is currently disabled',
  },
}

// Interactive Features
export const Password: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    type: 'password',
    helperText: 'Click the eye icon to toggle visibility',
  },
  render: InteractiveWrapper,
}

export const Clearable: Story = {
  args: {
    label: 'Search',
    placeholder: 'Type to search...',
    clearable: true,
    helperText: 'Clear button appears when you type',
  },
  render: InteractiveWrapper,
}

// Complex Examples
export const ValidationExample: Story = {
  render: () => {
    const [email, setEmail] = useState('')
    const [isValid, setIsValid] = useState(true)
    
    const validateEmail = (value: string) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(value)
    }
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      setEmail(value)
      setIsValid(value === '' || validateEmail(value))
    }
    
    return (
      <div className="w-80">
        <InputField
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={handleChange}
          invalid={!isValid}
          errorMessage={!isValid ? 'Please enter a valid email address' : undefined}
          helperText={isValid ? 'We\'ll use this to send you updates' : undefined}
          clearable
          required
        />
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Example showing real-time email validation with clear functionality.',
      },
    },
  },
}

export const AllVariantsComparison: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <InputField
        label="Filled Variant"
        placeholder="Filled style"
        variant="filled"
        value="Sample text"
        readOnly
      />
      <InputField
        label="Outlined Variant"
        placeholder="Outlined style"
        variant="outlined"
        value="Sample text"
        readOnly
      />
      <InputField
        label="Ghost Variant"
        placeholder="Ghost style"
        variant="ghost"
        value="Sample text"
        readOnly
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Side-by-side comparison of all three variants.',
      },
    },
  },
}

export const AllSizesComparison: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <InputField
        label="Small Size"
        placeholder="Small input"
        size="sm"
        value="Small text"
        readOnly
      />
      <InputField
        label="Medium Size"
        placeholder="Medium input"
        size="md"
        value="Medium text"
        readOnly
      />
      <InputField
        label="Large Size"
        placeholder="Large input"
        size="lg"
        value="Large text"
        readOnly
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Side-by-side comparison of all three sizes.',
      },
    },
  },
}

// Accessibility Examples
export const AccessibilityExample: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <InputField
        label="First Name"
        placeholder="Enter your first name"
        required
        helperText="Use Tab to navigate between fields"
        autoFocus
      />
      <InputField
        label="Last Name"
        placeholder="Enter your last name"
        required
      />
      <InputField
        label="Email"
        type="email"
        placeholder="Enter your email"
        required
        autoComplete="email"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates proper accessibility features including focus management, ARIA attributes, and keyboard navigation.',
      },
    },
  },
}
