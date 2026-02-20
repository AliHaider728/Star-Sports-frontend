import React from 'react'
import SlotCountdown from '../components/SlotCountdown'
import FAQ from '../components/Faq'
import VedioSlider from '../components/VedioSlider'


function Home() {
    return (
        <>
        <VedioSlider />
            <SlotCountdown />
           <FAQ />
        </>
    )
}

export default Home