import React from 'react';
import './Home.css';

export default function Home() {
    return (
        <div className="home">
            <main>
                <section>
                    <h2>À propos</h2>
                    <p>Contenu de présentation ici.</p>
                </section>
                
                <section>
                    <h2>Nos services</h2>
                    <ul>
                        <li>Service 1</li>
                        <li>Service 2</li>
                        <li>Service 3</li>
                    </ul>
                </section>
            </main>
        </div>
    );
}
