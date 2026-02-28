import { ChevronDown, ChevronUp, Clapperboard, Clock, Film, Flame, Gamepad2, History, Home, Library, Lightbulb, ListVideo, Music2, Newspaper, PlaySquare, Podcast, Radio, Repeat, Shirt, ShoppingBag, Trophy } from "lucide-react";
import { buttonStyle } from "../components/buttonStyle";
import { twMerge } from "tailwind-merge";
import { Children, useState } from "react";
import Button from '../components/Button'
import { playlists, subscriptions } from "../data/sidebar";
import { useSidebarContext } from "../context/SidebarContext";
import { PageHeaderFirstSection } from '../layouts/PageHeader'

const Sidebar = () => {
    const { isLargeOpen, isSmallOpen, close } = useSidebarContext()

    return (
        <>
            <aside className={`sticky top-0 overflow-y-auto 
    scrollbar-hidden pb-4 flex-col ml-1 hidden ${isLargeOpen ? 'lg:hidden' : 'lg:flex'
                }`}>
                <SmallSidebarItem Icon={Home} title='Home' url='/' />
                <SmallSidebarItem Icon={Repeat} title='Shorts' url='/shorts' />
                <SmallSidebarItem Icon={Clapperboard} title='Subscriptions' url='/subscriptions' />
                <SmallSidebarItem Icon={Library} title='Library' url='/library' />

            </aside>

            {isSmallOpen && (
                <div
                    onClick={close}
                    className="lg:hidden fixed inset-0 z-999
                    bg-secondary-dark opacity-50"
                ></div>
            )} 

            <aside className={`w-56 lg:sticky absolute top-0
            overflow-y-auto scrollbar-hidden pb-4 flex-col gap-2 px-2
                 ${isLargeOpen ? 
                'lg:flex' : 'lg:hidden'}
                ${isSmallOpen ? 
                " flex z-999 bg-white max-h-screen" : 'hidden'}`}>              
                <div className="sticky top-0 bg-white lg:hidden pt-2 pb-4 px-2">
                    <PageHeaderFirstSection/>
                </div>
                <LargeSidebarSection>
                    <LargeSidebarItem Icon={Home} title='Home' url='/' isActive='true' />
                    <LargeSidebarItem Icon={Clapperboard} title='Subscriptions' url='/subscriptions' />
                </LargeSidebarSection>
                <hr className="border-t border-gray-200 my-2" />

                <LargeSidebarSection visibleItemCount={5}>
                    <LargeSidebarItem Icon={Library} title='Library' url='/library' />
                    <LargeSidebarItem Icon={History} title='History' url='/history' />
                    <LargeSidebarItem Icon={PlaySquare} title='Your Videos' url='/your-videoes' />
                    <LargeSidebarItem Icon={Clock} title='Watch Later' url='/playlist?list=WL' />

                    {playlists.map(playlist => (
                        <LargeSidebarItem
                            key={playlist.id}
                            Icon={ListVideo}
                            title={playlist.name}
                            url={`/playlist?list=${playlist.id}`}
                        />

                    ))}
                </LargeSidebarSection>
                <hr className="border-t border-gray-200 my-2" />

                <LargeSidebarSection title='Subscriptions'>
                    {subscriptions.map(sub => (
                        <LargeSidebarItem
                            key={sub.id}
                            Icon={sub.imgUrl}
                            title={sub.channelName}
                            url={`/@${sub.id}`}
                        />
                    ))}
                </LargeSidebarSection>
                <hr className="border-t border-gray-200 my-2" />
                <LargeSidebarSection title="Explore">
                    <LargeSidebarItem
                        Icon={Flame}
                        title="Trending"
                        url="/trending"
                    />
                    <LargeSidebarItem
                        Icon={ShoppingBag}
                        title="Shopping"
                        url="/shopping"
                    />
                    <LargeSidebarItem Icon={Music2} title="Music" url="/music" />
                    <LargeSidebarItem
                        Icon={Film}
                        title="Movies & TV"
                        url="/movies-tv"
                    />
                    <LargeSidebarItem Icon={Radio} title="Live" url="/live" />
                    <LargeSidebarItem
                        Icon={Gamepad2}
                        title="Gaming"
                        url="/gaming"
                    />
                    <LargeSidebarItem Icon={Newspaper} title="News" url="/news" />
                    <LargeSidebarItem
                        Icon={Trophy}
                        title="Sports"
                        url="/sports"
                    />
                    <LargeSidebarItem
                        Icon={Lightbulb}
                        title="Learning"
                        url="/learning"
                    />
                    <LargeSidebarItem
                        Icon={Shirt}
                        title="Fashion & Beauty"
                        url="/fashion-beauty"
                    />
                    <LargeSidebarItem
                        Icon={Podcast}
                        title="Podcasts"
                        url="/podcasts"
                    />
                </LargeSidebarSection>



            </aside>
        </>
    )
}

export default Sidebar

function SmallSidebarItem({ Icon, title, url }) {
    if (!Icon) return null;
    return (
        <a href={url} className={twMerge(buttonStyle({
            variant: 'ghost'
        }), 'py-4 px-1 flex flex-col items-center rounded-lg gap-1')}>
            <Icon className='w-6 h-6' />
            <div className="text-sm">{title}</div>
        </a>
    )
}

function LargeSidebarSection({
    children,
    title,
    visibleItemCount = Number.POSITIVE_INFINITY,
}) {

    const [isExpanded, setIsExpanded] = useState(false)

    // i need to console log children array to so what it does
    const childrenArray = Children.toArray(children).flat()
    console.log(childrenArray)
    const showExpandButton = childrenArray.length > visibleItemCount

    const visibleChildren = isExpanded
        ? childrenArray
        : childrenArray.slice(0, visibleItemCount)
    const ButtonIcon = isExpanded ? ChevronUp : ChevronDown



    return (
        <div>
            {title && <div className="ml-4 mt-2 text-lg mb-1">
                {title}  </div>}
            {visibleChildren}

            {showExpandButton && (
                <Button
                    onClick={() => setIsExpanded((bool) => !bool)}
                    variant='ghost'
                    className='w-full flex items-center rounded-lg gap-4 p-3'
                >
                    <ButtonIcon className="w-6 h-6" />
                    <div>{isExpanded ? "Show Less" : "Show More"}</div>
                </Button>

            )}

        </div>
    )
}

function LargeSidebarItem({ Icon, title, url, isActive = false }) {
    if (!Icon) return null
    return (
        <a
            href={url}
            // onClick={()=>isActive==true}
            className={twMerge(buttonStyle({ variant: 'ghost' }),
                `w-full flex items-center rounded-lg gap-4 p-3
                ${isActive ? "font-bold bg-neutral-100 hover:bg-secondary"
                    : undefined
                }`
            )}
        >
            {typeof Icon === "string" ? (
                <img src={Icon} className="w-6 h-6 rounded-full" />
            ) : (
                <Icon className='w-6 h-6' />
            )}
            <div className="whitespace-nowrap overflow-hidden
            text-ellipsis">
                {title}
            </div>
        </a>
    )
}