import { memo, useEffect, useRef } from 'react';

interface LoadMoreProps  {
  onLoadMore:()=>void
  showMore:boolean
};

function LoadMore({onLoadMore,showMore}: LoadMoreProps) {
    const moreRef=useRef<HTMLDivElement>(null)
    const callbackRef=useRef(onLoadMore)


     useEffect(()=>{
        callbackRef.current=onLoadMore
    },[onLoadMore])

    useEffect(()=>{
        const observer=new IntersectionObserver((entries)=>{
           if(entries[0].isIntersecting) {
               callbackRef.current()
           }

        },{threshold:0.1})
        if(moreRef.current)observer.observe(moreRef.current)

        return ()=>observer.disconnect()
    },[showMore])

  return showMore ? <div ref={moreRef}></div> : null;

};

export default memo(LoadMore);
