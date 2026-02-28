import React, { useEffect, useRef, useState } from "react"
import Button from "./Button"
import { ChevronLeft, ChevronRight } from "lucide-react"


const TRANSLATE_AMOUNT = 200

const CatagoryPills = ({ categories, selectedCategory, onSelect }) => {

    const [ translate, setTranslate ] = useState(0)
    const [isLeftVisible, setIsLeftVisible] = useState(false)
    const [isRightVisible, setIsRightVisible] = useState(false)
    const containerRef = useRef(null)

    useEffect(() => {
        if (containerRef.current == null) return

        const observer = new ResizeObserver(entries => {
            const container = entries[0]?.target
            if (container == null) return

            setIsLeftVisible(translate > 0)
            setIsRightVisible(translate + container.clientWidth < container.scrollWidth)

        })
        observer.observe(containerRef.current)

        return () => {
            observer.disconnect()
        }
    }, [categories, translate])

    return (
        <div ref={containerRef}   className="overflow-y-hidden overflow-x-hidden relative">
            <div  className="flex whitespace-nowrap gap-3 transition-transform w-max" style={{transform: `translateX(-${translate}px)`}}> 
                {categories.map(category => (

                    <Button
                        key={category}
                        variant={selectedCategory === category ? 'dark' : 'default'}
                        onClick={() => onSelect(category)}
                        className='py-1 px-3 rounded-lg whitespace-nowrap'>
                        {category}
                    </Button>
                ))}
            </div>

            <div className='absolute left-0 top-0.5 -translate-0.5
            bg-linear-to-r from-white from-50% to-transparent w-24'>
                {isLeftVisible && (
                    <Button
                        variant='ghost'
                        size='icon'
                        className='h-full aspect-square w-auto p-1.5'
                        onClick={()=>{
                            setTranslate((t)=>{
                                const NEW_TRANSLATE  = t- TRANSLATE_AMOUNT
                                if (NEW_TRANSLATE <= 0) return 0
                                return NEW_TRANSLATE
                            })
                        }}
                    >
                        <ChevronLeft />
                    </Button>
                )}
            </div>

            <div className='absolute right-0 top-0.5 -translate-0.5
            bg-linear-to-r from-transparent to-50% to-white w-24 flex justify-end '>
                {isRightVisible && (
                    <Button
                        variant='ghost'
                        size='icon'
                        className='h-full aspect-square w-auto p-1.5'
                        onClick={()=>{
                            setTranslate((t)=>{
                                if (containerRef.current == null) {return t} 
                                const NEW_TRANSLATE = t + TRANSLATE_AMOUNT

                                const edge = containerRef.current.scrollWidth
                                const width = containerRef.current.clientWidth

                                if(NEW_TRANSLATE + width >= edge){
                                    return edge - width
                                }
                                return NEW_TRANSLATE
                            })
                        }}
                    >
                        <ChevronRight/>
                    </Button>
                )}
            </div>

        </div>
    )
}

export default CatagoryPills