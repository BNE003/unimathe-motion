import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {TOTAL, VideoAMI} from './Video';

registerRoot(() => <Composition id="Aufgabe" component={VideoAMI} durationInFrames={Math.round(TOTAL * 60)} fps={60} width={1920} height={1080} />);
