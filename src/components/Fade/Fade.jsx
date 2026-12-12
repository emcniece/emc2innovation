import React from 'react';
import PropTypes from 'prop-types';
// eslint-disable-next-line import/no-unresolved -- package only declares "exports", which this eslint-plugin-import can't resolve
import { Reveal } from 'react-awesome-reveal';

// Keeps the react-reveal <Fade left|bottom distance> API on top of react-awesome-reveal.
const Fade = ({ left, right, top, bottom, distance = '0px', duration, delay, children }) => {
  const px = parseInt(distance, 10) || 0;
  const from = { opacity: 0 };
  if (left) from.x = -px;
  else if (right) from.x = px;
  else if (top) from.y = -px;
  else if (bottom) from.y = px;

  return (
    <Reveal from={from} duration={duration} delay={delay}>
      {children}
    </Reveal>
  );
};

Fade.propTypes = {
  left: PropTypes.bool,
  right: PropTypes.bool,
  top: PropTypes.bool,
  bottom: PropTypes.bool,
  distance: PropTypes.string,
  duration: PropTypes.number,
  delay: PropTypes.number,
  children: PropTypes.node,
};

export default Fade;
