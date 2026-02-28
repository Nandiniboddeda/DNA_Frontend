import React from 'react';

const shimmer = `
  @keyframes shimmer {
    0% { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
`;

const skeletonBase = {
  background: 'linear-gradient(90deg, #e8e8e8 25%, #d0d0d0 50%, #e8e8e8 75%)',
  backgroundSize: '400px 100%',
  animation: 'shimmer 1.6s infinite linear',
  borderRadius: '6px',
};

const darkSkeletonBase = {
  background: 'linear-gradient(90deg, rgba(0,0,0,0.06) 25%, rgba(0,0,0,0.12) 50%, rgba(0,0,0,0.06) 75%)',
  backgroundSize: '400px 100%',
  animation: 'shimmer 1.6s infinite linear',
  borderRadius: '6px',
};

export default function NavigationSkeleton() {
  const navItems = [
    { width: '70%', active: true },
    { width: '55%', active: false },
    { width: '65%', active: false },
    { width: '60%', active: false },
  ];

  return (
    <>
      <style>{shimmer}</style>
      <nav style={{
        width: '260px',
        minHeight: '100vh',
        backgroundColor: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        padding: '0',
        fontFamily: 'sans-serif',
      }}>

        {/* Logo area */}
        {/* <div style={{
          padding: '20px 16px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          borderBottom: '1px solid rgba(0,0,0,0.08)',
          marginBottom: '8px',
        }}> */}
          {/* Logo icon skeleton */}
          {/* <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            flexShrink: 0,
            ...skeletonBase,
          }} /> */}
          {/* Logo text skeleton */}
          {/* <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            <div style={{ height: '12px', width: '80%', ...skeletonBase }} />
            <div style={{ height: '12px', width: '60%', ...skeletonBase }} />
          </div>
        </div> */}

        {/* "MENU" label skeleton */}
        <div style={{ padding: '8px 20px 12px' }}>
          <div style={{ height: '10px', width: '35px', ...skeletonBase }} />
        </div>

        {/* Nav items */}
        <ul style={{ listStyle: 'none', padding: '0 10px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item, i) => (
            <li key={i}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 14px',
                borderRadius: '10px',
                backgroundColor: item.active ? 'rgba(180, 0, 0, 0.1)' : 'transparent',
                border: item.active ? '1px solid rgba(200,0,0,0.15)' : '1px solid transparent',
              }}>
                {/* Icon skeleton */}
                <div style={{
                  width: '20px',
                  height: '20px',
                  flexShrink: 0,
                  ...skeletonBase,
                }} />
                {/* Label skeleton */}
                <div style={{
                  height: '13px',
                  width: item.width,
                  ...skeletonBase,
                }} />
              </div>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div style={{
          marginTop: 'auto',
          padding: '16px 20px',
          borderTop: '1px solid rgba(0,0,0,0.06)',
        }}>
          <div style={{ height: '10px', width: '60%', ...skeletonBase }} />
        </div>
      </nav>
    </>
  );
}
