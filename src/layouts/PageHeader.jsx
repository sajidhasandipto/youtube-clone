import { ArrowLeft, Bell, Menu, MenuIcon, Mic, Search, Upload, User } from 'lucide-react'
import React, { useState } from 'react'
import logo from '../assets/fahtube.png'
import Button from '../components/Button'
import { useSidebarContext } from '../context/SidebarContext'



const PageHeader = () => {
    const [showFullWidthSearch, setShowFullWidthSearch] = useState(false);


    return (
        <div className={`flex gap-10 lg:gap-15 justify-between pt-2 mb-6 mx-4`}>
            <PageHeaderFirstSection hidden={showFullWidthSearch}/>
            <form className={` gap-4 grow justify-center ${showFullWidthSearch ? 'flex' : 'hidden md:flex'}`}>
                {showFullWidthSearch && (
                    <Button
                        onClick={() => setShowFullWidthSearch(false)}
                        type='button'
                        size='icon'
                        className='shrink-0'>
                        <ArrowLeft />
                    </Button>
                )}

                <div className='flex grow max-w-150'>
                    <input type='search'
                        placeholder='Search'
                        className='flex grow rounded-l-full border
                     border-secondary-border
                     shadow-inner shadow-secondary
                    w-full py-1 px-4 text-lg 
                    focus:border-blue-400 outline-none'/>
                    <Button className='py-2 px-4 rounded-r-full border-secondary-border border border-l-0 shrink-0'>
                        <Search />
                    </Button>
                </div>
                <Button type='button' size='icon' className='shrink-0'>
                    <Mic />
                </Button>
            </form>
            <div className={`shrink-0 md:gap-2 ${showFullWidthSearch ? "hidden" : "flex"}`}>

                <Button onClick={() => setShowFullWidthSearch(true)} variant='ghost' size='icon' className='md:hidden'>
                    <Search />
                </Button>
                <Button variant='ghost' size='icon' className='md:hidden'>
                    <Mic />
                </Button>

                <Button variant='ghost' size='icon'>
                    <Upload />
                </Button>
                <Button variant='ghost' size='icon'>
                    <Bell />
                </Button>
                <Button variant='ghost' size='icon'>
                    <User />
                </Button>
            </div>
        </div>
    )
}

export default PageHeader

export function PageHeaderFirstSection({ hidden=false }) {
    const { toggle } = useSidebarContext()

    return (
        <div className={`gap-4 items-center shrink-0 ${hidden ? "hidden" : "flex"}`}>
            <Button onClick={toggle} variant='ghost' size='icon'>
                <Menu />
            </Button>

            <a href='/'>
                <img src={logo} className='h-6' />
            </a>
        </div>
    )
}