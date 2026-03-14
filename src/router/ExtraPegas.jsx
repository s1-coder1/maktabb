import React from 'react'
import gg from '../assets/1.png'
import gg1 from '../assets/2.png'
import gg2 from '../assets/3.png'
import gg3 from '../assets/4.png'
import gg4 from '../assets/5.png'
import gg5 from '../assets/10.png'
import gg6 from '../assets/11.png'
import gg7 from '../assets/12.png'
import gg8 from '../assets/13.png'
import gg9 from '../assets/14.png'
import './ExtraPegas.css'
function ExtraPegas() {
  return (
    <div className='asosiy'>
        <div className='a1'>
            <div className='img-page'>
                <div className='div-1'>
                    <img className='img22' src={gg} alt="rasm"/><br/>
                    <button className='btn-2'>Maktab binosining korinishi</button>
                </div>
                <div className='div-1'>
                    <img className='img22' src={gg1} alt="rasm"/><br/>
                    <button className='btn-2'>Maktab xoreografiya xonasi</button>
                </div>
                <div className='div-1'>
                    <img className='img22' src={gg2} alt="rasm"/><br/>
                    <button className='btn-2'>Maktab foyesi</button>
                </div>
                <div className='div-1'>
                    <img className='img22' src={gg3} alt="rasm"/><br/>
                    <button className='btn-2'>Maktab foyesi</button>
                </div>
                <div className='div-1'>
                    <img className='img22' src={gg4} alt="rasm"/><br/>
                    <button className='btn-2'>Kompyuter grafika xonasi</button>
                </div>
            </div>
        </div>
        <div className='text-22'>
            <span className='text-23'>Maktab galereyasi</span>
        </div>
        <div className='width-11'>
            <div className='text-divv'>
                <img className='divv1' src={gg5} alt="rasm" />
                <img className='divv1' src={gg6} alt="rasm" />
                <img className='divv1' src={gg7} alt="rasm" />
            </div>
            <div className='text-divv'>
                <img className='divv1' src={gg8} alt="rasm" />
                <img className='divv1' src={gg9} alt="rasm" />
                <img className='divv1' src={gg7} alt="rasm" />
            </div>
        </div>
    </div>
  )
}

export default ExtraPegas;