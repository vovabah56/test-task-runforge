import {Activity, Boxes, GitBranch, Settings2} from 'lucide-react';

export function Sidebar() {
    return <aside className="sidebar">
        <a className="brand" aria-label="Runforge home">
            <span className="brand-mark"></span>
            <span>runforge<span className="brand-period">.</span></span>
        </a>
        <span className=""></span><span><b></b><small></small></span>
        <nav className="main-nav">
            <a className="nav-link active"><Activity size={17}/>Runs<span className="nav-count">8</span></a>
            <a className="nav-link"><Boxes size={17}/>Projects</a><a className="nav-link"><GitBranch size={17}/>Repositories</a>
        </nav>
        <div className="sidebar-bottom"><a className="nav-link" ><Settings2 size={17}/>Settings</a>

        </div>
    </aside>;
}
