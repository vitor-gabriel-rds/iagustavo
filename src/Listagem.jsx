import './Listagem.css'

function Listagem() {
    return ( 
        <>
            <main>
                <section>
                    <h1>Tabela de Usuários</h1>
                    <table border="1">
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Email</th>
                                <th>Senha</th> 
                                <th>Editar</th>
                                <th>Excluir</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Ana</td>
                                <td>ana123@gmail.com</td>
                                <td>123qwe</td>
                                <td>📝</td>
                                <td>🗑️</td>
                            </tr>
                            <tr>
                                <td>Andrey</td>
                                <td>andrey123@gmail.com</td>
                                <td>1qaz2wsx</td>
                                <td>📝</td>
                                <td>🗑️</td>
                            </tr>
                            <tr>
                                <td>Carlos</td>
                                <td>carlos123@gmail.com</td>
                                <td>789zxc</td>
                                <td>📝</td>
                                <td>🗑️</td>
                            </tr>
                        </tbody>
                    </table>
                </section>
            </main>
        </>
    );
}

export default Listagem; 