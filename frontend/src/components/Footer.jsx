
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div className='md:mx-10'>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                {/*-------Left Section-----*/}
                <div>
                    <img className='mb-5 w-40' src={assets.logo} alt="" />
                    <p className='w-full md:w-2/3 text-gray-600 leading-6'>Medicare is your trusted digital healthcare companion, dedicated to connecting you with the best medical care. From expert consultations to seamless appointment scheduling, we're here to support your health journey with convenience and reliability.</p>
                </div>

                {/*-------Center Section-----*/}
                <div>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Contact us</li>
                        <li>Privacy policy</li>
                    </ul>

                </div>

                {/*-------Right Section-----*/}
                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>+1-367-005-9937</li>
                        <li>medicaredesk@gmail.com</li>
                    </ul>

                </div>

            </div>

            {/*-------Copyright Text-----*/}
            <div>
                <hr />
                <p className='py-5 text-sm text-center  border-t border-t-gray-400'>
                    Copyright &copy; {new Date().getFullYear()} Medicare - All Rights Reserved.               
                </p>
            </div>
        </div>
    )
}

export default Footer