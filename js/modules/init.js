// A module that asynchronously loads employee data from a JSON file.

export async function loadEmployees() {
    const response = await fetch('./data/employees.json')
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
    }
    const employees = await response.json()
    return employees
}