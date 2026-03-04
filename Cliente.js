class Cliente{
    #cpf;
    constructor(nome, cpf, endereco){
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefone = new Set();
    }

    get cpf(){
        return this.#cpf;
    }

    nomeUpper(){
        return this.nome.toUpperCase();
    }

    nomeLower(){
        return this.nome.toLowerCase();
    }
}

class Empresa {
    #cnpj;
    constructor(razaoSocial, nomeFantasia, cnpj, endereco){
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.telefone = new Set();
        this.clientes = new Set();
    }

    get cnpj(){
        return this.#cnpj;
    }

    razaoSocialUpper(){
        return this.razaoSocial.toUpperCase();
    }

    razaoSocialLower(){
        return this.razaoSocial.toLowerCase();
    }

    nomeFantasiaUpper(){
        return this.nomeFantasia.toUpperCase();
    }   

    nomeFantasiaLower(){
        return this.nomeFantasia.toLowerCase();
    }

    detalhe(){
        let texto = `Razão Social: ${this.razaoSocial}\nNome Fantasia: ${this.nomeFantasia}\n------------------------------------`;
        for(let c of this.clientes){
            texto += `\nCliente: ${c.nome}, \nCPF: ${c.cpf}, \nEndereço: ${c.endereco.rua}, ${c.endereco.numero}, ${c.endereco.bairro}, ${c.endereco.cidade}, ${c.endereco.estado}`;
            for(let t of c.telefone){
                texto += `\nDDD: ${t.ddd} Número: ${t.numero}`;
            }
            texto += `\n------------------------------------`;
        }
        return texto;
    }
}

class Telefone{
    constructor(numero, ddd){
        this.numero = numero;
        this.ddd = ddd;
    }
}

class Endereco{
    constructor(rua, numero, bairro, cidade, estado){
        this.rua = rua;
        this.numero = numero;
        this.bairro = bairro;
        this.cidade = cidade;
        this.estado = estado;
    }

    ruaUpper(){
        return this.rua.toUpperCase();
    }

    ruaLower(){
        return this.rua.toLowerCase();
    }

    bairroUpper(){
        return this.bairro.toUpperCase();
    }

    bairroLower(){
        return this.bairro.toLowerCase();
    }

    cidadeUpper(){
        return this.cidade.toUpperCase();
    }

    cidadeLower(){
        return this.cidade.toLowerCase();
    }

    estadoUpper(){
        return this.estado.toUpperCase();
    }

    estadoLower(){
        return this.estado.toLowerCase();
    }
    
}

var enderecoEmpresa = new Endereco("Avenida X", 1000, "Bairro Y", "Cidade Z", "Estado W");
var empresa1 = new Empresa("Empresa X LTDA", "Empresa X", "12.345.678/0001-00", enderecoEmpresa);
empresa1.telefone.add(new Telefone("98765-4321", "11"));
empresa1.telefone.add(new Telefone("91234-5678", "11"));

var endereco1 = new Endereco("Rua A", 123, "Bairro B", "Cidade C", "Estado D");
var cliente1 = new Cliente("João Silva", "123.456.789-00", endereco1);
cliente1.telefone.add(new Telefone("91234-5678", "11"));
cliente1.telefone.add(new Telefone("99876-5432", "11"));
empresa1.clientes.add(cliente1);

var endereco2 = new Endereco("Rua E", 456, "Bairro F", "Cidade G", "Estado H");
var cliente2 = new Cliente("Maria Souza", "987.654.321-00", endereco2);
cliente2.telefone.add(new Telefone("91234-5678", "11"));
cliente2.telefone.add(new Telefone("99876-5432", "11"));
empresa1.clientes.add(cliente2);

var endereco3 = new Endereco("Rua I", 789, "Bairro J", "Cidade K", "Estado L");
var cliente3 = new Cliente("Carlos Oliveira", "456.789.123-00", endereco3);
cliente3.telefone.add(new Telefone("91234-5678", "11"));
cliente3.telefone.add(new Telefone("98765-4321", "11"));
empresa1.clientes.add(cliente3);

console.log(empresa1.detalhe());