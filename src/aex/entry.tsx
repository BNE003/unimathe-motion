import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {TOTAL, VideoAEX} from './Video';

registerRoot(() => <Composition id="Aufgabe" component={VideoAEX} durationInFrames={Math.round(TOTAL * 60)} fps={60} width={1920} height={1080} />);
