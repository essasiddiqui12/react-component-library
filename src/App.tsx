import React from 'react'
import InputField from './components/InputField'
import DataTable from './components/DataTable'

// Sample data for the DataTable
interface SampleUser {
  id: number
  name: string
  email: string
  role: string
}

const sampleData: SampleUser[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
]

const columns = [
  { key: 'name' as keyof SampleUser, header: 'Name', sortable: true },
  { key: 'email' as keyof SampleUser, header: 'Email', sortable: true },
  { key: 'role' as keyof SampleUser, header: 'Role', sortable: false },
]

function App() {
  const [inputValue, setInputValue] = React.useState('')
  const [selectedRows, setSelectedRows] = React.useState<SampleUser[]>([])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          React Component Library
        </h1>
        
        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              InputField Component
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Standard Input"
                placeholder="Enter your name"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                helperText="This is helper text"
              />
              <InputField
                label="Error State"
                placeholder="Enter email"
                invalid
                errorMessage="Please enter a valid email"
                variant="outlined"
              />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              DataTable Component
            </h2>
            <DataTable<SampleUser>
              data={sampleData}
              columns={columns}
              selectable
              onRowSelect={setSelectedRows}
            />
            {selectedRows.length > 0 && (
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Selected rows: {selectedRows.length}
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default App
