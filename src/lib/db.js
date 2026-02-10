// Local Database Service
const DB_KEYS = {
  USERS: 'users',
  EMPLOYEES: 'employees',
  DIVISIONS: 'divisions',
  NEXT_EMPLOYEE_ID: 'nextEmployeeId',
  NEXT_DIVISION_ID: 'nextDivisionId',
};

// Initialize default admin user
const initializeDefaultData = () => {
  if (typeof window === 'undefined') return;

  const existingUsers = JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '[]');
  if (existingUsers.length === 0) {
    const defaultAdmin = {
      id: 1,
      username: 'admin',
      password: 'admin',
      email: 'admin@example.com',
      name: 'Administrator',
    };
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify([defaultAdmin]));
  }

  // Initialize divisions
  const existingDivisions = JSON.parse(localStorage.getItem(DB_KEYS.DIVISIONS) || '[]');
  if (existingDivisions.length === 0) {
    const defaultDivisions = [
      { id: 1, name: 'Engineering' },
      { id: 2, name: 'Marketing' },
      { id: 3, name: 'Sales' },
      { id: 4, name: 'HR' },
    ];
    localStorage.setItem(DB_KEYS.DIVISIONS, JSON.stringify(defaultDivisions));
    localStorage.setItem(DB_KEYS.NEXT_DIVISION_ID, '5');
  }

  // Initialize employees
  const existingEmployees = JSON.parse(localStorage.getItem(DB_KEYS.EMPLOYEES) || '[]');
  if (existingEmployees.length === 0) {
    const defaultEmployees = [
      {
        id: 1,
        name: 'John Doe',
        phone: '+62 812345678',
        position: 'Senior Developer',
        division: { id: 1, name: 'Engineering' },
        image: 'https://i.pravatar.cc/150?img=1',
      },
      {
        id: 2,
        name: 'Jane Smith',
        phone: '+62 812345679',
        position: 'Product Manager',
        division: { id: 2, name: 'Marketing' },
        image: 'https://i.pravatar.cc/150?img=2',
      },
      {
        id: 3,
        name: 'Mike Johnson',
        phone: '+62 812345680',
        position: 'Sales Executive',
        division: { id: 3, name: 'Sales' },
        image: 'https://i.pravatar.cc/150?img=3',
      },
    ];
    localStorage.setItem(DB_KEYS.EMPLOYEES, JSON.stringify(defaultEmployees));
    localStorage.setItem(DB_KEYS.NEXT_EMPLOYEE_ID, '4');
  }
};

// Auth Functions
export const authDB = {
  login: async (username, password) => {
    return new Promise((resolve) => {
      // Simulate API delay
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        initializeDefaultData();

        const users = JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '[]');
        const user = users.find((u) => u.username === username && u.password === password);

        if (user) {
          const token = `fake-token-${Date.now()}`;
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));
          resolve({
            success: true,
            data: {
              token,
              user,
            },
          });
        } else {
          resolve({
            success: false,
            message: 'Username atau Password Salah',
          });
        }
      }, 500);
    });
  },

  logout: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
        resolve({ success: true });
      }, 300);
    });
  },

  updateProfile: async (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        const users = JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '[]');
        const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        const userIndex = users.findIndex((u) => u.id === currentUser.id);

        if (userIndex !== -1) {
          users[userIndex] = {
            ...users[userIndex],
            ...data,
          };
          localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
          localStorage.setItem('user', JSON.stringify(users[userIndex]));
          resolve({ success: true, user: users[userIndex] });
        } else {
          resolve({ success: false, message: 'User not found' });
        }
      }, 300);
    });
  },
};

// Employee Functions
export const employeeDB = {
  getAll: async (page = 1, perPage = 10, filters = {}) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        initializeDefaultData();

        let employees = JSON.parse(localStorage.getItem(DB_KEYS.EMPLOYEES) || '[]');

        // Apply filters
        if (filters.name) {
          employees = employees.filter((e) =>
            e.name.toLowerCase().includes(filters.name.toLowerCase())
          );
        }

        if (filters.division_id) {
          employees = employees.filter((e) => e.division && String(e.division.id) === String(filters.division_id));
        }

        const total = employees.length;
        const startIndex = (page - 1) * perPage;
        const paginatedEmployees = employees.slice(startIndex, startIndex + perPage);

        resolve({
          success: true,
          data: {
            employees: paginatedEmployees,
          },
          pagination: {
            total,
            per_page: perPage,
            page,
            last_page: Math.ceil(total / perPage),
          },
        });
      }, 300);
    });
  },

  getById: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        const employees = JSON.parse(localStorage.getItem(DB_KEYS.EMPLOYEES) || '[]');
        const employee = employees.find((e) => String(e.id) === String(id));

        if (employee) {
          resolve({ success: true, data: { employee } });
        } else {
          resolve({ success: false, message: 'Employee not found' });
        }
      }, 200);
    });
  },

  create: async (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        const employees = JSON.parse(localStorage.getItem(DB_KEYS.EMPLOYEES) || '[]');
        let nextId = parseInt(localStorage.getItem(DB_KEYS.NEXT_EMPLOYEE_ID) || '1');

        const newEmployee = {
          id: nextId,
          name: data.name,
          phone: data.phone,
          position: data.position,
          division: data.division,
          image: data.image || 'https://i.pravatar.cc/150?img=' + nextId,
        };

        employees.push(newEmployee);
        localStorage.setItem(DB_KEYS.EMPLOYEES, JSON.stringify(employees));
        localStorage.setItem(DB_KEYS.NEXT_EMPLOYEE_ID, String(nextId + 1));

        resolve({ success: true, data: { employee: newEmployee } });
      }, 300);
    });
  },

  update: async (id, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        const employees = JSON.parse(localStorage.getItem(DB_KEYS.EMPLOYEES) || '[]');
        const index = employees.findIndex((e) => String(e.id) === String(id));

        if (index !== -1) {
          employees[index] = {
            ...employees[index],
            ...data,
          };
          localStorage.setItem(DB_KEYS.EMPLOYEES, JSON.stringify(employees));
          resolve({ success: true, data: { employee: employees[index] } });
        } else {
          resolve({ success: false, message: 'Employee not found' });
        }
      }, 300);
    });
  },

  delete: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        const employees = JSON.parse(localStorage.getItem(DB_KEYS.EMPLOYEES) || '[]');
        const filteredEmployees = employees.filter((e) => String(e.id) !== String(id));

        localStorage.setItem(DB_KEYS.EMPLOYEES, JSON.stringify(filteredEmployees));
        resolve({ success: true });
      }, 300);
    });
  },
};

// Division Functions
export const divisionDB = {
  getAll: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        initializeDefaultData();

        const divisions = JSON.parse(localStorage.getItem(DB_KEYS.DIVISIONS) || '[]');

        resolve({
          success: true,
          data: {
            divisions,
          },
        });
      }, 300);
    });
  },

  getById: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        const divisions = JSON.parse(localStorage.getItem(DB_KEYS.DIVISIONS) || '[]');
        const division = divisions.find((d) => String(d.id) === String(id));

        if (division) {
          resolve({ success: true, data: { division } });
        } else {
          resolve({ success: false, message: 'Division not found' });
        }
      }, 200);
    });
  },

  create: async (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        const divisions = JSON.parse(localStorage.getItem(DB_KEYS.DIVISIONS) || '[]');
        let nextId = parseInt(localStorage.getItem(DB_KEYS.NEXT_DIVISION_ID) || '1');

        const newDivision = {
          id: nextId,
          name: data.name,
        };

        divisions.push(newDivision);
        localStorage.setItem(DB_KEYS.DIVISIONS, JSON.stringify(divisions));
        localStorage.setItem(DB_KEYS.NEXT_DIVISION_ID, String(nextId + 1));

        resolve({ success: true, data: { division: newDivision } });
      }, 300);
    });
  },

  update: async (id, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        const divisions = JSON.parse(localStorage.getItem(DB_KEYS.DIVISIONS) || '[]');
        const index = divisions.findIndex((d) => String(d.id) === String(id));

        if (index !== -1) {
          divisions[index] = {
            ...divisions[index],
            ...data,
          };
          localStorage.setItem(DB_KEYS.DIVISIONS, JSON.stringify(divisions));
          resolve({ success: true, data: { division: divisions[index] } });
        } else {
          resolve({ success: false, message: 'Division not found' });
        }
      }, 300);
    });
  },

  delete: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (typeof window === 'undefined') {
          resolve({ success: false, message: 'Client-side only' });
          return;
        }

        const divisions = JSON.parse(localStorage.getItem(DB_KEYS.DIVISIONS) || '[]');
        const filteredDivisions = divisions.filter((d) => String(d.id) !== String(id));

        localStorage.setItem(DB_KEYS.DIVISIONS, JSON.stringify(filteredDivisions));
        resolve({ success: true });
      }, 300);
    });
  },
};
