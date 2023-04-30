import React, { useState, useEffect } from 'react'
import { HiArrowLeft } from 'react-icons/hi'
import { PayPalScriptProvider, PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js';

const Payments = () => {

    const [amount, setAmount] = useState(0);

    const handleChange = (event) => {
        setAmount(event.target.value);
    }
    const style = { "layout": "vertical" };

    const ButtonWrapper = () => {

        const [{ options }, dispatch] = usePayPalScriptReducer();

        useEffect(() => {
            dispatch({
                value: {
                    ...options
                },
            });
        }, []);

        return (<>
            <PayPalButtons
                style={style}
                disabled={false}
                fundingSource={undefined}
                createOrder={(data, actions) => {
                    return actions.order
                        .create({
                            purchase_units: [
                                {
                                    amount: {
                                        currency_code: 'USD',
                                        value: amount,
                                    },
                                },
                            ],
                        })
                        .then((orderId) => {
                            // Your code here after create the order
                            return orderId;
                        });
                }}
                onApprove={(data, actions) => {
                    return actions.order.capture().then(() => {
                        // Your code here after capture the order
                    });
                }}
            />
        </>
        );
    }

    return (
        <div
            className='w-[350px] h-full m-auto space-y-3 '
        >
            <a href='https://iamaditya.me/' className='space-x-2 mt-4 flex items-center text-blue-800 font-bold font-rubik'><HiArrowLeft className='font-bold' /> <h3>Back</h3></a>
            <h1 className='font-bold font-merriweather text-xl text-center'>Pay using PayPal</h1>
            <div className='space-y-3'>
                <input
                    className='rounded-md shadow-md border-gray-900 border px-3 py-1 font-rubik w-full'
                    type='text'
                    placeholder='In USD'
                    value={amount}
                    onChange={(event) => handleChange(event)}
                />
                <PayPalScriptProvider
                    options={{
                        "client-id": "AdptUAmab1EG3qt6P7HhW5hTr2hZkjlm4cTAiy_pHEsVd3xYaTm7iV8xvwLyh9IC7XxXifOQ246YHrYW",
                        components: "buttons",
                        currency: "USD"
                    }}
                >
                    <ButtonWrapper
                        currency='USD'
                        showSpinner={false}
                    />
                </PayPalScriptProvider>
            </div>
        </div>
    )
}

export default Payments
