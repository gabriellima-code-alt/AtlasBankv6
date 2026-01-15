// ========== Database Manager (IndexedDB + localStorage) ==========
// Sistema de persistência de dados com IndexedDB como banco de dados local

const DB_NAME = 'AtlasBankDB';
const DB_VERSION = 1;
const STORES = {
    users: 'users',
    transactions: 'transactions',
    investmentBoxes: 'investmentBoxes',
    creditCard: 'creditCard',
    appState: 'appState'
};

let db = null;

// Inicializar o banco de dados
async function initializeDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => {
            console.error('Erro ao abrir banco de dados:', request.error);
            reject(request.error);
        };

        request.onsuccess = () => {
            db = request.result;
            console.log('Banco de dados inicializado com sucesso');
            resolve(db);
        };

        request.onupgradeneeded = (event) => {
            const database = event.target.result;

            // Criar object stores se não existirem
            if (!database.objectStoreNames.contains(STORES.users)) {
                database.createObjectStore(STORES.users, { keyPath: 'id' });
            }

            if (!database.objectStoreNames.contains(STORES.transactions)) {
                const transStore = database.createObjectStore(STORES.transactions, { keyPath: 'id' });
                transStore.createIndex('userId', 'userId', { unique: false });
            }

            if (!database.objectStoreNames.contains(STORES.investmentBoxes)) {
                const boxStore = database.createObjectStore(STORES.investmentBoxes, { keyPath: 'id' });
                boxStore.createIndex('userId', 'userId', { unique: false });
            }

            if (!database.objectStoreNames.contains(STORES.creditCard)) {
                const cardStore = database.createObjectStore(STORES.creditCard, { keyPath: 'id' });
                cardStore.createIndex('userId', 'userId', { unique: false });
            }

            if (!database.objectStoreNames.contains(STORES.appState)) {
                database.createObjectStore(STORES.appState, { keyPath: 'key' });
            }

            console.log('Object stores criados com sucesso');
        };
    });
}

// Salvar estado da aplicação
async function saveAppState(state) {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORES.appState], 'readwrite');
        const store = transaction.objectStore(STORES.appState);
        const request = store.put({ key: 'appState', data: state, timestamp: Date.now() });

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            console.log('Estado da aplicação salvo com sucesso');
            resolve(request.result);
        };
    });
}

// Carregar estado da aplicação
async function loadAppState() {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORES.appState], 'readonly');
        const store = transaction.objectStore(STORES.appState);
        const request = store.get('appState');

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            const result = request.result;
            if (result) {
                console.log('Estado da aplicação carregado com sucesso');
                resolve(result.data);
            } else {
                resolve(null);
            }
        };
    });
}

// Salvar usuário
async function saveUser(user) {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORES.users], 'readwrite');
        const store = transaction.objectStore(STORES.users);
        const request = store.put({ ...user, id: 'currentUser' });

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            console.log('Usuário salvo com sucesso');
            resolve(request.result);
        };
    });
}

// Carregar usuário
async function loadUser() {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORES.users], 'readonly');
        const store = transaction.objectStore(STORES.users);
        const request = store.get('currentUser');

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            const result = request.result;
            if (result) {
                console.log('Usuário carregado com sucesso');
                resolve(result);
            } else {
                resolve(null);
            }
        };
    });
}

// Adicionar transação
async function addTransaction(transaction) {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const tx = db.transaction([STORES.transactions], 'readwrite');
        const store = tx.objectStore(STORES.transactions);
        const request = store.add(transaction);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            console.log('Transação salva com sucesso');
            resolve(request.result);
        };
    });
}

// Carregar todas as transações
async function loadTransactions() {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORES.transactions], 'readonly');
        const store = transaction.objectStore(STORES.transactions);
        const request = store.getAll();

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            console.log('Transações carregadas com sucesso');
            resolve(request.result || []);
        };
    });
}

// Limpar transações
async function clearTransactions() {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORES.transactions], 'readwrite');
        const store = transaction.objectStore(STORES.transactions);
        const request = store.clear();

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            console.log('Transações limpas com sucesso');
            resolve();
        };
    });
}

// Adicionar caixinha de investimento
async function addInvestmentBox(box) {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const tx = db.transaction([STORES.investmentBoxes], 'readwrite');
        const store = tx.objectStore(STORES.investmentBoxes);
        const request = store.add(box);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            console.log('Caixinha salva com sucesso');
            resolve(request.result);
        };
    });
}

// Carregar todas as caixinhas
async function loadInvestmentBoxes() {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORES.investmentBoxes], 'readonly');
        const store = transaction.objectStore(STORES.investmentBoxes);
        const request = store.getAll();

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            console.log('Caixinhas carregadas com sucesso');
            resolve(request.result || []);
        };
    });
}

// Atualizar caixinha
async function updateInvestmentBox(box) {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const tx = db.transaction([STORES.investmentBoxes], 'readwrite');
        const store = tx.objectStore(STORES.investmentBoxes);
        const request = store.put(box);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            console.log('Caixinha atualizada com sucesso');
            resolve(request.result);
        };
    });
}

// Deletar caixinha
async function deleteInvestmentBox(boxId) {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const tx = db.transaction([STORES.investmentBoxes], 'readwrite');
        const store = tx.objectStore(STORES.investmentBoxes);
        const request = store.delete(boxId);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            console.log('Caixinha deletada com sucesso');
            resolve();
        };
    });
}

// Salvar cartão de crédito
async function saveCreditCard(card) {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const tx = db.transaction([STORES.creditCard], 'readwrite');
        const store = tx.objectStore(STORES.creditCard);
        const request = store.put({ ...card, id: 'currentCard' });

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            console.log('Cartão de crédito salvo com sucesso');
            resolve(request.result);
        };
    });
}

// Carregar cartão de crédito
async function loadCreditCard() {
    if (!db) await initializeDatabase();

    return new Promise((resolve, reject) => {
        const tx = db.transaction([STORES.creditCard], 'readonly');
        const store = tx.objectStore(STORES.creditCard);
        const request = store.get('currentCard');

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            const result = request.result;
            if (result) {
                console.log('Cartão de crédito carregado com sucesso');
                resolve(result);
            } else {
                resolve(null);
            }
        };
    });
}

// Sincronizar com localStorage como backup
function syncWithLocalStorage(data) {
    try {
        localStorage.setItem('bankAppState', JSON.stringify(data));
        console.log('Dados sincronizados com localStorage');
    } catch (error) {
        console.error('Erro ao sincronizar com localStorage:', error);
    }
}

// Carregar do localStorage como fallback
function loadFromLocalStorageFallback() {
    try {
        const data = localStorage.getItem('bankAppState');
        if (data) {
            console.log('Dados carregados do localStorage (fallback)');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Erro ao carregar do localStorage:', error);
    }
    return null;
}

// Função auxiliar para salvar tudo
async function saveAllData(appState) {
    try {
        await saveAppState(appState);
        await saveUser(appState.user);
        await saveCreditCard(appState.creditCard);
        
        // Limpar transações antigas e salvar novas
        await clearTransactions();
        for (const transaction of appState.transactions) {
            await addTransaction(transaction);
        }
        
        // Salvar caixinhas
        for (const box of appState.investmentBoxes) {
            await updateInvestmentBox(box);
        }
        
        // Sincronizar com localStorage como backup
        syncWithLocalStorage(appState);
        
        console.log('Todos os dados foram salvos com sucesso');
    } catch (error) {
        console.error('Erro ao salvar todos os dados:', error);
        // Fallback para localStorage
        syncWithLocalStorage(appState);
    }
}

// Função auxiliar para carregar tudo
async function loadAllData() {
    try {
        const appState = await loadAppState();
        if (appState) {
            console.log('Dados carregados do IndexedDB');
            return appState;
        }
    } catch (error) {
        console.error('Erro ao carregar do IndexedDB:', error);
    }
    
    // Fallback para localStorage
    const fallbackData = loadFromLocalStorageFallback();
    if (fallbackData) {
        return fallbackData;
    }
    
    return null;
}

// Inicializar banco de dados quando a página carregar
document.addEventListener('DOMContentLoaded', async () => {
    try {
        await initializeDatabase();
        console.log('Sistema de persistência de dados inicializado');
    } catch (error) {
        console.error('Erro ao inicializar banco de dados:', error);
        console.log('Usando localStorage como fallback');
    }
});
