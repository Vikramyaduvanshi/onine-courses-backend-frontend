import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Authprovider } from './context/Authcontext.jsx'
import {Provider} from "react-redux"
import { store } from './redux/store.jsx'
createRoot(document.getElementById('root')).render(

<BrowserRouter>
<Authprovider>
        <Provider store={store}>
                <App />
        </Provider>
</Authprovider>
</BrowserRouter>

)
