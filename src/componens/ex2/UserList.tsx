import  { useMemo } from 'react';
type User = {
  id: number;
  name: string;
  age: number;
};
export default function UserList() {
  const users: User[] = [
    { id: 1, name: 'Kien', age: 17 },
    { id: 2, name: 'Quan', age: 22 },
    { id: 3, name: 'Son', age: 19 },
    { id: 4, name: 'Cong', age: 15 },
    { id: 5, name: 'Cat', age: 25 },
  ];
  const filteredUsers = useMemo(() => {
    return users.filter(user => user.age > 18);
  }, [users]);

  return (
    <div    >
      <h2>Danh sách người dùng trên 18 tuổi:</h2>
      <ul>
        {filteredUsers.map(user => (
          <li key={user.id}>
            {user.name} ({user.age} tuổi)
          </li>
        ))}
      </ul>
    </div>
  );
}
