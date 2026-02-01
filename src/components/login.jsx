import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
export const Login = () => {
  const { id } = useParams();
  const count = useSelector((state) => state.counter.value);
  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    fontFamily: 'Arial, sans-serif',
    border: '5px solid green',
    'background-color': '#ccc'
  };
  const tableStyle2 = {
    width: '100%',
    borderCollapse: 'collapse',
    fontFamily: 'Arial, sans-serif',
    border: '5px solid green',
    'background-color': 'yellow'
  };
  return (
    <div>
      <button>Next</button>
      <table style={count % 2 != 0 ? tableStyle : tableStyle2}>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Age</th>
            <th>Id</th>
            <th>Count</th>
          </tr>
        </thead>
        <tbody>
          {data.map((x) => (
            <tr key={x.id}>
              <td>{x.firstName}</td>
              <td>{x.lastName}</td>
              <td>{x.age}</td>
              <td>{id}</td>
              <td>{count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const Logout = () => {
  const { id } = useParams();
  return (
    <div>
      <table style="width:100%; border-collapse:collapse; font-family:Arial, sans-serif;">
        <thead>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Age</th>
          <th>Id</th>
        </thead>
        {logoutData.map((x) => (
          <tbody>
            <tr key={x.id}>
              <td>{x.firstName}</td>
              <td>{x.lastName}</td>
              <td>{x.age}</td>
              <td>{id}</td>
            </tr>
          </tbody>
        ))}
      </table>
    </div>
  );
};

const data = [
  { firstName: 'jhon', lastName: 'doe', age: 15, id: 'dfdass' },
  { firstName: 'simon', lastName: 'philip', age: 52, id: 'dfda2s' }
];
const logoutData = [
  { firstName: 'signed out', lastName: 'signed out', age: 0, id: 'dfd8s' },
  { firstName: 'signed out', lastName: 'signed out', age: 0, id: 'dfda5s' }
];
