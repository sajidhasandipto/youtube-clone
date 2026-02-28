import React, { useEffect, useRef, useState } from 'react'
import formatDuration from '../utils/formatDuration';
import {formatTimeAgo} from '../utils/formatTimeAgo'

const VIEW_FORMATTER = new Intl.NumberFormat(undefined, {
    notation: 'compact'
})

const VideoGridItem = ({ ...props }) => {
    const [isVideoPlaying, setIsVideoPlaying] = useState(false)
    const videoRef = useRef(null)

    useEffect(()=>{
        if(videoRef.current === null) return 

        if(isVideoPlaying){
            videoRef.current.currentTime = 0
            videoRef.current.play()
        } else {
            videoRef.current.pause()
        }

    }, [isVideoPlaying])

    return (
        <div className='flex flex-col gap-2'
        onMouseEnter={()=> setIsVideoPlaying(true)}
        onMouseLeave={() => setIsVideoPlaying(false)}
        >
            <a href={`/watch?v=${props.id}`} className='relative aspect-video'>
                <img src={props.thumbnailUrl} className={`block w-full
            h-full object-cover transition-[border-radius] duration-200
            ${
                isVideoPlaying ? 'rounded-none' : 'rounded-xl'
            }`}/>
                <div className='absolute bottom-1 right-1 
        bg-secondary-dark text-secondary text-sm px-0.5 rounded'>
                    {formatDuration(props.duration)}
                </div>
                <video ref={videoRef} 
                className={`block h-full object-cover absolute inset-0
                transition-opacity duration-200
                ${
                    isVideoPlaying ? 'opacity-100 delay-200' : "opacity-0"
                }`}
                muted playsInline src={props.videoUrl}/>
            </a>
            <div className='flex gap-2'>
                < a href={`/@${props.channel.id}`} className='shrink-0' >
                    <img src={props.channel.profileUrl} className='w-12 h-12 rounded-full' />
                </a>
                <div className='flex flex-col'>
                    <a href={`/watch?v=${props.id}`} className='font-bold' >
                        {props.title}
                    </a>
                    <a href={`/@${props.channel.id}`} className='text-secondary-text text-sm'>
                        {props.channel.name}
                    </a>
                    <div className='text-secondary-text text-sm'>
                        {VIEW_FORMATTER.format(props.views)} views • {
                            formatTimeAgo(props.postedAt)
                        }
                    </div>
                </div>
            </div>

        </div>
    )
}

export default VideoGridItem