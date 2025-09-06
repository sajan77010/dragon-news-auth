import Marquee from 'react-fast-marquee';
import { Link } from 'react-router-dom';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-2 bg-gray-400 p-2'>
            <p className='bg-[#D72050] text-white-100 px-4 py-2'>Latest</p>
                
                <Marquee pauseOnHover={true} speed={100} className='space-x-10'>
                    <Link to='/news'>
                     <p>Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as...s</p>
                    </Link>
                       <Link to='/news'>
                     <p>Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as...</p>
                    </Link>
                       <Link to='/news'>
                     <p>Match Highlights: Germany vs Spain — as it happened   !   Match Highlights: Germany vs Spain as...</p>
                    </Link>
                </Marquee>
        </div>
    );
};

export default LatestNews;