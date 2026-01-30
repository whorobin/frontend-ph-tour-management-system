import React, { type ReactNode } from 'react';
import NAvbar from './NAvbar';
import Footer from './Footer';

interface IProps {
    children: ReactNode;
}

const CommonLayout = ({ children }: IProps) => {
    return (
        <div className='min-h-screen flex  flex-col'>
            <NAvbar></NAvbar>
            <div className='grow-1'>{children}</div>
            <Footer></Footer>
        </div>
    );
};

export default CommonLayout;