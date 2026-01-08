import { useAppNavigation } from '../hooks/Navigate';
import ThemeDark from '../components/ThemeDark';
import { useEffect, useState } from 'react';
import { UserApi } from '../api/User';


export default function User() {
  const { navigateWithState} = useAppNavigation();
  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState();

  useEffect(()=>{
    const loadData = async () => {
      const response = await UserApi.getAllUsers();
      console.log(response)
      if(!response.success){
        console.log(response.message);
        setErrors({success: response.success, message: response.message})
      }
      setUsers(response.data);
    }
      loadData();
  },[]);

  console.log(errors);

  return (
    <div className='grid gap-4'>
      {users.map((user, index)=><div key={index} className='bg-background text-primary w-fit'>
        <p>id: {user.id}</p>
        <p>name: {user.name}</p>
        <div>
          <button type='button' onClick={()=>navigateWithState(`${user.id}`, {...user})} className='bg-blue-400 px-4 py3 rounded-lg'>
            Editar
          </button>
        </div>
      </div>)}
      <p>Boton para modo claro y oscuro</p>
        <ThemeDark/>
    </div>
  )
}
