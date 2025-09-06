import { Link } from 'react-router-dom';
import userIcon from '../../assets/user.png'

const NavBar = () => {
    return (
        <div className='flex justify-between items-center'>
            <div className=''></div>
            <div className="nav space-x-5">
                <Link to='/'>Home</Link>
                <Link to='/about'>About</Link>
                <Link to='/portfolio'>Portfolio</Link>
                <Link to='/contact'>Contact</Link>
            </div>

            <div className="login flex items- center gap-2">
                <div className=''>
                    <img src={userIcon} alt="" />
                </div>
                <Link to={"/auth/login"} className='btn btn-neutral rounded-none'>Login</Link>
            </div>
             
        </div>
    );
};

export default NavBar;