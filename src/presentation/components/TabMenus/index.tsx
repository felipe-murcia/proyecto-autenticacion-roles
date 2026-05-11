import { useNavigate } from 'react-router-dom';
import type { MenuItem } from 'primereact/menuitem';
import { Menubar } from 'primereact/menubar';
import { Avatar } from 'primereact/avatar';
import { SplitButton } from 'primereact/splitbutton';
import { useAuth } from '../../hooks/useAuth';

export default function TabMenus() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const items: MenuItem[] = [
        { label: 'Home', icon: 'pi pi-home', command: () => navigate('/') },
        { label: 'Posts', icon: 'pi pi-list', command: () => navigate('/posts') },
        { label: 'Comments', icon: 'pi pi-comments', command: () => navigate('/comments') },
        { label: 'Users', icon: 'pi pi-users', command: () => navigate('/users') }
    ];

    const end = (
        <div className="flex align-items-center gap-2">
            <Avatar image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png" shape="circle" />
            <SplitButton label={user?.username} icon="pi pi-user" model={[
                { label: 'Sign Out', icon: 'pi pi-sign-out', command: () => logout() },
            ]} size='small' text  />
        </div>
    );

    return (
        <div className="card">
            <Menubar  model={items}  end={end}/>
        </div>
    )
}
        