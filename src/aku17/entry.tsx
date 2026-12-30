import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {TOTAL, VideoAKU17} from './Video';

registerRoot(() => <Composition id="Aufgabe" component={VideoAKU17} durationInFrames={Math.round(TOTAL * 60)} fps={60} width={1920} height={1080} />);
