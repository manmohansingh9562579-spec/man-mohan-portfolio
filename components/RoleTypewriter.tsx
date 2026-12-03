'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const roles = [
  'Full-Stack Developer',
  'Software Engineer in the making',
  'Next.js & TypeScript Builder',
  'Backend Engineering Learner',
];

export default function RoleTypewriter() {
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [visible, setVisible] = useState(roles[0]);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(roles[0]);
      return;
    }

    let character = roles[0].length;
    let deleting = true;
    let current = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = roles[current];
      if (deleting) {
        character -= 1;
        setVisible(word.slice(0, character));
        if (character <= 0) {
          deleting = false;
          current = (current + 1) % roles.length;
          setRoleIndex(current);
          timeout = setTimeout(tick, 350);
          return;
        }
        timeout = setTimeout(tick, 38);
        return;
      }

      character += 1;
      setVisible(roles[current].slice(0, character));
      if (character >= roles[current].length) {
        deleting = true;
        timeout = setTimeout(tick, 1500);
        return;
      }
      timeout = setTimeout(tick, 65);
    };

    timeout = setTimeout(tick, 1500);
    return () => clearTimeout(timeout);
  }, [reduceMotion]);

  return (
    <p className="role-typewriter" aria-label={roles[roleIndex]}>
      <span aria-hidden="true">{visible}</span>
      {!reduceMotion && <span className="role-caret" aria-hidden="true" />}
    </p>
  );
}
