import React from 'react';
import Header from '../components/Header';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div className='container mx-auto p-5'>
            <Header></Header>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;