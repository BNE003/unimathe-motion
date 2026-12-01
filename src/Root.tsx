import React from 'react';
import {Composition} from 'remotion';
import {Video, VideoProps} from './Video';
import {FPS, H, W} from './theme';
import {TOTAL} from './timeline';
import {VideoVR, VRProps} from './vr/Video';
import {TOTAL as TOTAL_VR} from './vr/timeline';
import {KUProps, VideoKU} from './ku/Video';
import {TOTAL as TOTAL_KU} from './ku/timeline';
import {IVProps, VideoIV} from './iv/Video';
import {TOTAL as TOTAL_IV} from './iv/timeline';
import {Styleguide} from './ds/Styleguide';
import {VideoIVR2} from './ivr2/Video';
import {TOTAL as TOTAL_IVR2} from './ivr2/timeline';
import {VideoIVR4} from './ivr4/Video';
import {VideoIVR3} from './ivr3/Video';
import {VideoIVR1} from './ivr1/Video';
import {TOTAL as TOTAL_IVR1} from './ivr1/timeline';
import {TOTAL as TOTAL_IVR3} from './ivr3/timeline';
import {TOTAL as TOTAL_IVR4} from './ivr4/timeline';
import * as DS from './ds/tokens';
import {VideoIMA1} from './ima1/Video';
import {TOTAL as TOTAL_IMA1} from './ima1/timeline';
import {VideoIMA4} from './ima4/Video';
import {TOTAL as TOTAL_IMA4} from './ima4/timeline';
import {VideoIMA2} from './ima2/Video';
import {TOTAL as TOTAL_IMA2} from './ima2/timeline';
import {VideoIMA3} from './ima3/Video';
import {TOTAL as TOTAL_IMA3} from './ima3/timeline';
import {VideoIMA0} from './ima0/Video';
import {TOTAL as TOTAL_IMA0} from './ima0/timeline';
import {VideoILA1} from './ila1/Video';
import {TOTAL as TOTAL_ILA1} from './ila1/timeline';
import {VideoILA2} from './ila2/Video';
import {TOTAL as TOTAL_ILA2} from './ila2/timeline';
import {VideoILA3} from './ila3/Video';
import {TOTAL as TOTAL_ILA3} from './ila3/timeline';
import {VideoILA4} from './ila4/Video';
import {TOTAL as TOTAL_ILA4} from './ila4/timeline';
import {VideoILA0} from './ila0/Video';
import {TOTAL as TOTAL_ILA0} from './ila0/timeline';
import {VideoIDE1} from './ide1/Video';
import {TOTAL as TOTAL_IDE1} from './ide1/timeline';
import {VideoIDE2} from './ide2/Video';
import {TOTAL as TOTAL_IDE2} from './ide2/timeline';
import {VideoIDE3} from './ide3/Video';
import {TOTAL as TOTAL_IDE3} from './ide3/timeline';
import {VideoIDE4} from './ide4/Video';
import {TOTAL as TOTAL_IDE4} from './ide4/timeline';
import {VideoIDE0} from './ide0/Video';
import {TOTAL as TOTAL_IDE0} from './ide0/timeline';
import {VideoIEW1} from './iew1/Video';
import {TOTAL as TOTAL_IEW1} from './iew1/timeline';
import {VideoIEW2} from './iew2/Video';
import {TOTAL as TOTAL_IEW2} from './iew2/timeline';
import {VideoIEW3} from './iew3/Video';
import {TOTAL as TOTAL_IEW3} from './iew3/timeline';
import {VideoIEW4} from './iew4/Video';
import {TOTAL as TOTAL_IEW4} from './iew4/timeline';
import {VideoIEW0} from './iew0/Video';
import {TOTAL as TOTAL_IEW0} from './iew0/timeline';
import {VideoIMG1} from './img1/Video';
import {TOTAL as TOTAL_IMG1} from './img1/timeline';
import {VideoIMG2} from './img2/Video';
import {TOTAL as TOTAL_IMG2} from './img2/timeline';
import {VideoIMG3} from './img3/Video';
import {TOTAL as TOTAL_IMG3} from './img3/timeline';
import {VideoIMG4} from './img4/Video';
import {TOTAL as TOTAL_IMG4} from './img4/timeline';
import {VideoIMG5} from './img5/Video';
import {TOTAL as TOTAL_IMG5} from './img5/timeline';
import {VideoIMG0} from './img0/Video';
import {TOTAL as TOTAL_IMG0} from './img0/timeline';
import {VideoILG1} from './ilg1/Video';
import {TOTAL as TOTAL_ILG1} from './ilg1/timeline';
import {VideoILG2} from './ilg2/Video';
import {TOTAL as TOTAL_ILG2} from './ilg2/timeline';
import {VideoILG3} from './ilg3/Video';
import {TOTAL as TOTAL_ILG3} from './ilg3/timeline';
import {VideoILG4} from './ilg4/Video';
import {TOTAL as TOTAL_ILG4} from './ilg4/timeline';
import {VideoILG5} from './ilg5/Video';
import {TOTAL as TOTAL_ILG5} from './ilg5/timeline';
import {VideoILG0} from './ilg0/Video';
import {TOTAL as TOTAL_ILG0} from './ilg0/timeline';
import {VideoIIN1} from './iin1/Video';
import {TOTAL as TOTAL_IIN1} from './iin1/timeline';
import {VideoIIN2} from './iin2/Video';
import {TOTAL as TOTAL_IIN2} from './iin2/timeline';
import {VideoIIN3} from './iin3/Video';
import {TOTAL as TOTAL_IIN3} from './iin3/timeline';
import {VideoIIN4} from './iin4/Video';
import {TOTAL as TOTAL_IIN4} from './iin4/timeline';
import {VideoIIN5} from './iin5/Video';
import {TOTAL as TOTAL_IIN5} from './iin5/timeline';
import {VideoIIN0} from './iin0/Video';
import {TOTAL as TOTAL_IIN0} from './iin0/timeline';
import {VideoIGR1} from './igr1/Video';
import {TOTAL as TOTAL_IGR1} from './igr1/timeline';
import {VideoIGR2} from './igr2/Video';
import {TOTAL as TOTAL_IGR2} from './igr2/timeline';
import {VideoIGR3} from './igr3/Video';
import {TOTAL as TOTAL_IGR3} from './igr3/timeline';
import {VideoIGR4} from './igr4/Video';
import {TOTAL as TOTAL_IGR4} from './igr4/timeline';
import {VideoIGR5} from './igr5/Video';
import {TOTAL as TOTAL_IGR5} from './igr5/timeline';
import {VideoIGR0} from './igr0/Video';
import {TOTAL as TOTAL_IGR0} from './igr0/timeline';
import {VideoIRI1} from './iri1/Video';
import {TOTAL as TOTAL_IRI1} from './iri1/timeline';
import {VideoIRI2} from './iri2/Video';
import {TOTAL as TOTAL_IRI2} from './iri2/timeline';
import {VideoIRI3} from './iri3/Video';
import {TOTAL as TOTAL_IRI3} from './iri3/timeline';
import {VideoIRI4} from './iri4/Video';
import {TOTAL as TOTAL_IRI4} from './iri4/timeline';
import {VideoIRI5} from './iri5/Video';
import {TOTAL as TOTAL_IRI5} from './iri5/timeline';
import {VideoIRI0} from './iri0/Video';
import {TOTAL as TOTAL_IRI0} from './iri0/timeline';
import {VideoIKO1} from './iko1/Video';
import {TOTAL as TOTAL_IKO1} from './iko1/timeline';
import {VideoIKO2} from './iko2/Video';
import {TOTAL as TOTAL_IKO2} from './iko2/timeline';
import {VideoIKO3} from './iko3/Video';
import {TOTAL as TOTAL_IKO3} from './iko3/timeline';
import {VideoIKO4} from './iko4/Video';
import {TOTAL as TOTAL_IKO4} from './iko4/timeline';
import {VideoIKO5} from './iko5/Video';
import {TOTAL as TOTAL_IKO5} from './iko5/timeline';
import {VideoIKO0} from './iko0/Video';
import {TOTAL as TOTAL_IKO0} from './iko0/timeline';
import {VideoIKZ1} from './ikz1/Video';
import {TOTAL as TOTAL_IKZ1} from './ikz1/timeline';
import {VideoIKZ2} from './ikz2/Video';
import {TOTAL as TOTAL_IKZ2} from './ikz2/timeline';
import {VideoIKZ3} from './ikz3/Video';
import {TOTAL as TOTAL_IKZ3} from './ikz3/timeline';
import {VideoIKZ4} from './ikz4/Video';
import {TOTAL as TOTAL_IKZ4} from './ikz4/timeline';
import {VideoIKZ5} from './ikz5/Video';
import {TOTAL as TOTAL_IKZ5} from './ikz5/timeline';
import {VideoIKZ6} from './ikz6/Video';
import {TOTAL as TOTAL_IKZ6} from './ikz6/timeline';
import {VideoIKZ0} from './ikz0/Video';
import {TOTAL as TOTAL_IKZ0} from './ikz0/timeline';
import {VideoIFR1} from './ifr1/Video';
import {TOTAL as TOTAL_IFR1} from './ifr1/timeline';
import {VideoIFR2} from './ifr2/Video';
import {TOTAL as TOTAL_IFR2} from './ifr2/timeline';
import {VideoIFR3} from './ifr3/Video';
import {TOTAL as TOTAL_IFR3} from './ifr3/timeline';
import {VideoIFR4} from './ifr4/Video';
import {TOTAL as TOTAL_IFR4} from './ifr4/timeline';
import {VideoIFR5} from './ifr5/Video';
import {TOTAL as TOTAL_IFR5} from './ifr5/timeline';
import {VideoIFR6} from './ifr6/Video';
import {TOTAL as TOTAL_IFR6} from './ifr6/timeline';
import {VideoIFR0} from './ifr0/Video';
import {TOTAL as TOTAL_IFR0} from './ifr0/timeline';
import {VideoIGW1} from './igw1/Video';
import {TOTAL as TOTAL_IGW1} from './igw1/timeline';
import {VideoIGW2} from './igw2/Video';
import {TOTAL as TOTAL_IGW2} from './igw2/timeline';
import {VideoIGW3} from './igw3/Video';
import {TOTAL as TOTAL_IGW3} from './igw3/timeline';
import {VideoIGW4} from './igw4/Video';
import {TOTAL as TOTAL_IGW4} from './igw4/timeline';
import {VideoIGW5} from './igw5/Video';
import {TOTAL as TOTAL_IGW5} from './igw5/timeline';
import {VideoIGW6} from './igw6/Video';
import {TOTAL as TOTAL_IGW6} from './igw6/timeline';
import {VideoIGW0} from './igw0/Video';
import {TOTAL as TOTAL_IGW0} from './igw0/timeline';
import {VideoIDR1} from './idr1/Video';
import {TOTAL as TOTAL_IDR1} from './idr1/timeline';
import {VideoIDR2} from './idr2/Video';
import {TOTAL as TOTAL_IDR2} from './idr2/timeline';
import {VideoIDR3} from './idr3/Video';
import {TOTAL as TOTAL_IDR3} from './idr3/timeline';
import {VideoIDR4} from './idr4/Video';
import {TOTAL as TOTAL_IDR4} from './idr4/timeline';
import {VideoIDR5} from './idr5/Video';
import {TOTAL as TOTAL_IDR5} from './idr5/timeline';
import {VideoIDR6} from './idr6/Video';
import {TOTAL as TOTAL_IDR6} from './idr6/timeline';
import {VideoIDR0} from './idr0/Video';
import {TOTAL as TOTAL_IDR0} from './idr0/timeline';

const base = {component: Video, durationInFrames: Math.round(TOTAL * FPS), fps: FPS, width: W, height: H};

const baseVR = {component: VideoVR, durationInFrames: Math.round(TOTAL_VR * FPS), fps: FPS, width: W, height: H};

const baseKU = {component: VideoKU, durationInFrames: Math.round(TOTAL_KU * FPS), fps: FPS, width: W, height: H};

const baseIV = {component: VideoIV, durationInFrames: Math.round(TOTAL_IV * DS.FPS), fps: DS.FPS, width: DS.W, height: DS.H};

import {VideoIIR1} from './iir1/Video';
import {TOTAL as TOTAL_IIR1} from './iir1/timeline';
import {VideoIIR2} from './iir2/Video';
import {TOTAL as TOTAL_IIR2} from './iir2/timeline';
import {VideoIIR3} from './iir3/Video';
import {TOTAL as TOTAL_IIR3} from './iir3/timeline';
import {VideoIIR4} from './iir4/Video';
import {TOTAL as TOTAL_IIR4} from './iir4/timeline';
import {VideoIIR5} from './iir5/Video';
import {TOTAL as TOTAL_IIR5} from './iir5/timeline';
import {VideoIIR6} from './iir6/Video';
import {TOTAL as TOTAL_IIR6} from './iir6/timeline';
import {VideoIIR7} from './iir7/Video';
import {TOTAL as TOTAL_IIR7} from './iir7/timeline';
import {VideoIIR0} from './iir0/Video';
import {TOTAL as TOTAL_IIR0} from './iir0/timeline';
export const Root: React.FC = () => (
  <>
    <Composition id="InApp-Eigenvektoren" {...baseIV} defaultProps={{music: true} as IVProps} />
    <Composition id="InApp-Eigenvektoren-ohneMusik" {...baseIV} defaultProps={{music: false} as IVProps} />
    <Composition id="InApp-VR-V2" component={VideoIVR2} durationInFrames={Math.round(TOTAL_IVR2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-VR-V4" component={VideoIVR4} durationInFrames={Math.round(TOTAL_IVR4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-VR-V3" component={VideoIVR3} durationInFrames={Math.round(TOTAL_IVR3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-VR-V1" component={VideoIVR1} durationInFrames={Math.round(TOTAL_IVR1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-MA-V1" component={VideoIMA1} durationInFrames={Math.round(TOTAL_IMA1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-MA-V4" component={VideoIMA4} durationInFrames={Math.round(TOTAL_IMA4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-MA-V2" component={VideoIMA2} durationInFrames={Math.round(TOTAL_IMA2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-MA-V3" component={VideoIMA3} durationInFrames={Math.round(TOTAL_IMA3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-MA-V0" component={VideoIMA0} durationInFrames={Math.round(TOTAL_IMA0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-LA-V1" component={VideoILA1} durationInFrames={Math.round(TOTAL_ILA1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-LA-V2" component={VideoILA2} durationInFrames={Math.round(TOTAL_ILA2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-LA-V3" component={VideoILA3} durationInFrames={Math.round(TOTAL_ILA3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-LA-V4" component={VideoILA4} durationInFrames={Math.round(TOTAL_ILA4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-LA-V0" component={VideoILA0} durationInFrames={Math.round(TOTAL_ILA0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DE-V1" component={VideoIDE1} durationInFrames={Math.round(TOTAL_IDE1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DE-V2" component={VideoIDE2} durationInFrames={Math.round(TOTAL_IDE2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DE-V3" component={VideoIDE3} durationInFrames={Math.round(TOTAL_IDE3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DE-V4" component={VideoIDE4} durationInFrames={Math.round(TOTAL_IDE4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DE-V0" component={VideoIDE0} durationInFrames={Math.round(TOTAL_IDE0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-EW-V1" component={VideoIEW1} durationInFrames={Math.round(TOTAL_IEW1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-EW-V2" component={VideoIEW2} durationInFrames={Math.round(TOTAL_IEW2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-EW-V3" component={VideoIEW3} durationInFrames={Math.round(TOTAL_IEW3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-EW-V4" component={VideoIEW4} durationInFrames={Math.round(TOTAL_IEW4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-EW-V0" component={VideoIEW0} durationInFrames={Math.round(TOTAL_IEW0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-MG-V1" component={VideoIMG1} durationInFrames={Math.round(TOTAL_IMG1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-MG-V2" component={VideoIMG2} durationInFrames={Math.round(TOTAL_IMG2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-MG-V3" component={VideoIMG3} durationInFrames={Math.round(TOTAL_IMG3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-MG-V4" component={VideoIMG4} durationInFrames={Math.round(TOTAL_IMG4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-MG-V5" component={VideoIMG5} durationInFrames={Math.round(TOTAL_IMG5 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-MG-V0" component={VideoIMG0} durationInFrames={Math.round(TOTAL_IMG0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-LG-V1" component={VideoILG1} durationInFrames={Math.round(TOTAL_ILG1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-LG-V2" component={VideoILG2} durationInFrames={Math.round(TOTAL_ILG2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-LG-V3" component={VideoILG3} durationInFrames={Math.round(TOTAL_ILG3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-LG-V4" component={VideoILG4} durationInFrames={Math.round(TOTAL_ILG4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-LG-V5" component={VideoILG5} durationInFrames={Math.round(TOTAL_ILG5 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-LG-V0" component={VideoILG0} durationInFrames={Math.round(TOTAL_ILG0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IN-V1" component={VideoIIN1} durationInFrames={Math.round(TOTAL_IIN1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IN-V2" component={VideoIIN2} durationInFrames={Math.round(TOTAL_IIN2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IN-V3" component={VideoIIN3} durationInFrames={Math.round(TOTAL_IIN3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IN-V4" component={VideoIIN4} durationInFrames={Math.round(TOTAL_IIN4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IN-V5" component={VideoIIN5} durationInFrames={Math.round(TOTAL_IIN5 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IN-V0" component={VideoIIN0} durationInFrames={Math.round(TOTAL_IIN0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GR-V1" component={VideoIGR1} durationInFrames={Math.round(TOTAL_IGR1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GR-V2" component={VideoIGR2} durationInFrames={Math.round(TOTAL_IGR2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GR-V3" component={VideoIGR3} durationInFrames={Math.round(TOTAL_IGR3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GR-V4" component={VideoIGR4} durationInFrames={Math.round(TOTAL_IGR4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GR-V5" component={VideoIGR5} durationInFrames={Math.round(TOTAL_IGR5 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GR-V0" component={VideoIGR0} durationInFrames={Math.round(TOTAL_IGR0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-RI-V1" component={VideoIRI1} durationInFrames={Math.round(TOTAL_IRI1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-RI-V2" component={VideoIRI2} durationInFrames={Math.round(TOTAL_IRI2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-RI-V3" component={VideoIRI3} durationInFrames={Math.round(TOTAL_IRI3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-RI-V4" component={VideoIRI4} durationInFrames={Math.round(TOTAL_IRI4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-RI-V5" component={VideoIRI5} durationInFrames={Math.round(TOTAL_IRI5 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-RI-V0" component={VideoIRI0} durationInFrames={Math.round(TOTAL_IRI0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KO-V1" component={VideoIKO1} durationInFrames={Math.round(TOTAL_IKO1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KO-V2" component={VideoIKO2} durationInFrames={Math.round(TOTAL_IKO2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KO-V3" component={VideoIKO3} durationInFrames={Math.round(TOTAL_IKO3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KO-V4" component={VideoIKO4} durationInFrames={Math.round(TOTAL_IKO4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KO-V5" component={VideoIKO5} durationInFrames={Math.round(TOTAL_IKO5 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KO-V0" component={VideoIKO0} durationInFrames={Math.round(TOTAL_IKO0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KZ-V1" component={VideoIKZ1} durationInFrames={Math.round(TOTAL_IKZ1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KZ-V2" component={VideoIKZ2} durationInFrames={Math.round(TOTAL_IKZ2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KZ-V3" component={VideoIKZ3} durationInFrames={Math.round(TOTAL_IKZ3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KZ-V4" component={VideoIKZ4} durationInFrames={Math.round(TOTAL_IKZ4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KZ-V5" component={VideoIKZ5} durationInFrames={Math.round(TOTAL_IKZ5 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KZ-V6" component={VideoIKZ6} durationInFrames={Math.round(TOTAL_IKZ6 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-KZ-V0" component={VideoIKZ0} durationInFrames={Math.round(TOTAL_IKZ0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-FR-V1" component={VideoIFR1} durationInFrames={Math.round(TOTAL_IFR1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-FR-V2" component={VideoIFR2} durationInFrames={Math.round(TOTAL_IFR2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-FR-V3" component={VideoIFR3} durationInFrames={Math.round(TOTAL_IFR3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-FR-V4" component={VideoIFR4} durationInFrames={Math.round(TOTAL_IFR4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-FR-V5" component={VideoIFR5} durationInFrames={Math.round(TOTAL_IFR5 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-FR-V6" component={VideoIFR6} durationInFrames={Math.round(TOTAL_IFR6 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-FR-V0" component={VideoIFR0} durationInFrames={Math.round(TOTAL_IFR0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GW-V1" component={VideoIGW1} durationInFrames={Math.round(TOTAL_IGW1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GW-V2" component={VideoIGW2} durationInFrames={Math.round(TOTAL_IGW2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GW-V3" component={VideoIGW3} durationInFrames={Math.round(TOTAL_IGW3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GW-V4" component={VideoIGW4} durationInFrames={Math.round(TOTAL_IGW4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GW-V5" component={VideoIGW5} durationInFrames={Math.round(TOTAL_IGW5 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GW-V6" component={VideoIGW6} durationInFrames={Math.round(TOTAL_IGW6 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-GW-V0" component={VideoIGW0} durationInFrames={Math.round(TOTAL_IGW0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DR-V1" component={VideoIDR1} durationInFrames={Math.round(TOTAL_IDR1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DR-V2" component={VideoIDR2} durationInFrames={Math.round(TOTAL_IDR2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DR-V3" component={VideoIDR3} durationInFrames={Math.round(TOTAL_IDR3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DR-V4" component={VideoIDR4} durationInFrames={Math.round(TOTAL_IDR4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DR-V5" component={VideoIDR5} durationInFrames={Math.round(TOTAL_IDR5 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DR-V6" component={VideoIDR6} durationInFrames={Math.round(TOTAL_IDR6 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-DR-V0" component={VideoIDR0} durationInFrames={Math.round(TOTAL_IDR0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-Styleguide" component={Styleguide} durationInFrames={60} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IR-V1" component={VideoIIR1} durationInFrames={Math.round(TOTAL_IIR1 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IR-V2" component={VideoIIR2} durationInFrames={Math.round(TOTAL_IIR2 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IR-V3" component={VideoIIR3} durationInFrames={Math.round(TOTAL_IIR3 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IR-V4" component={VideoIIR4} durationInFrames={Math.round(TOTAL_IIR4 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IR-V5" component={VideoIIR5} durationInFrames={Math.round(TOTAL_IIR5 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IR-V6" component={VideoIIR6} durationInFrames={Math.round(TOTAL_IIR6 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IR-V7" component={VideoIIR7} durationInFrames={Math.round(TOTAL_IIR7 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="InApp-IR-V0" component={VideoIIR0} durationInFrames={Math.round(TOTAL_IIR0 * DS.FPS)} fps={DS.FPS} width={DS.W} height={DS.H} />
    <Composition id="Eigenvektoren" {...base} defaultProps={{music: true, voice: true} as VideoProps} />
    <Composition id="Eigenvektoren-ohneMusik" {...base} defaultProps={{music: false, voice: true} as VideoProps} />
    <Composition id="Vektorraeume" {...baseVR} defaultProps={{music: true, voice: true} as VRProps} />
    <Composition id="Vektorraeume-ohneMusik" {...baseVR} defaultProps={{music: false, voice: true} as VRProps} />
    <Composition id="Klausur-Unterraum" {...baseKU} defaultProps={{music: true, voice: true} as KUProps} />
    <Composition id="Klausur-Unterraum-ohneMusik" {...baseKU} defaultProps={{music: false, voice: true} as KUProps} />
  </>
);
