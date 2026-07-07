# Padroes de Projeto (Design Patterns) - Frontend Web (`fogosaguia-web`)

Este documento detalha os principais padroes de projeto (Design Patterns) adotados no desenvolvimento do frontend do **Fogos Aguia**. A aplicacao destes padroes visa garantir a legibilidade do codigo, facilidade de manutencao, escalabilidade e conformidade com as melhores praticas modernas em **Next.js 14+** com **TypeScript**.

---

## 1. Padroes de Componentes (React Patterns)

### Container-Presenter Pattern (Separacao de Responsabilidades)

* **Onde e usado:** Em todas as paginas e features da aplicacao.
* **Como funciona:** Existe uma separacao clara entre dois tipos de componentes:
  * **Container (ou Page):** Responsavel por buscar dados, gerenciar estado e orquestrar a logica. Geralmente e um Server Component no Next.js ou um componente que utiliza hooks customizados.
  * **Presenter (ou componente visual):** Recebe dados via `props` e e puramente responsavel pela renderizacao visual. Nao possui logica de negocio nem acesso direto a servicos.
* **Vantagem:** O componente visual pode ser testado isoladamente e reutilizado em contextos diferentes.
* **Exemplo conceitual:**
  ```tsx
  // Container (Page) - Busca dados e gerencia estado
  // src/app/(public)/catalogo/page.tsx
  export default async function CatalogoPage({ searchParams }) {
    const products = await productService.getAll(searchParams);
    return <ProductGrid products={products} />;
  }

  // Presenter - Apenas renderiza o que recebe
  // src/features/products/components/ProductGrid.tsx
  export function ProductGrid({ products }: { products: Product[] }) {
    return (
      <div className={styles.grid}>
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    );
  }
  ```

### Compound Component Pattern

* **Onde e usado:** Em componentes complexos e compostos, como o `ProductCard`, `AdminTable` e `ImageGallery`.
* **Como funciona:** Um componente pai expoe subcomponentes como propriedades estaticas, permitindo que o consumidor monte o layout de forma flexivel e declarativa.
* **Exemplo conceitual:**
  ```tsx
  // Uso composto e flexivel
  <ProductCard>
    <ProductCard.Image src={product.imageUrl} alt={product.name} />
    <ProductCard.Body>
      <ProductCard.Title>{product.name}</ProductCard.Title>
      <ProductCard.Price value={product.price} />
    </ProductCard.Body>
    <ProductCard.DiscountBadge percent={product.discount} />
  </ProductCard>
  ```

---

## 2. Padroes de Estado e Dados

### Custom Hook Pattern

* **Onde e usado:** Em todas as features para encapsular logica de estado, validacao e chamadas a API.
* **Regra do Projeto:** Toda logica de dados de uma feature deve residir em um hook customizado dedicado. Componentes nunca devem chamar servicos diretamente.
* **Exemplos de hooks por feature:**

  | Feature | Hook | Responsabilidade |
  |---|---|---|
  | Produtos (Publico) | `useProductSearch` | Busca paginada com filtros e debounce |
  | Produtos (Admin) | `useProductMutations` | Criacao, edicao, ativacao/inativacao |
  | Categorias | `useCategories` | Listagem de categorias para filtros |
  | Autenticacao | `useAuth` | Login, logout, verificacao de sessao |

* **Exemplo conceitual:**
  ```tsx
  // src/features/products/hooks/useProductSearch.ts
  export function useProductSearch(filters: ProductFilters) {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const debouncedFilters = useDebounce(filters, 300);

    useEffect(() => {
      setIsLoading(true);
      productService.getAll(debouncedFilters)
        .then(setProducts)
        .finally(() => setIsLoading(false));
    }, [debouncedFilters]);

    return { products, isLoading };
  }
  ```

### Zustand - Store Pattern (Estado Global)

* **Onde e usado:** Para gerenciar o estado de sessao do administrador (token JWT, dados do usuario logado).
* **Por que Zustand e nao Context API aqui:** O estado de autenticacao e mutavel, acessado frequentemente e precisa de persistencia em `localStorage`. O Zustand oferece uma API mais simples e performatica para este caso.
* **Regra do Projeto:** A `authStore` e o unico estado global da aplicacao. Estados de UI e dados de pagina devem usar estado local (`useState`) ou hooks de busca.
* **Estrutura da store:**
  ```tsx
  // src/store/authStore.ts
  interface AuthState {
    token: string | null;
    user: AdminUser | null;
    login: (token: string, user: AdminUser) => void;
    logout: () => void;
  }

  export const useAuthStore = create<AuthState>()(
    persist(
      (set) => ({
        token: null,
        user: null,
        login: (token, user) => set({ token, user }),
        logout: () => set({ token: null, user: null }),
      }),
      { name: 'fogosaguia-auth' }
    )
  );
  ```

---

## 3. Padroes de Validacao de Formularios

### Schema Validation com Zod + React Hook Form

* **Onde e usado:** Em todos os formularios da aplicacao (Login, Recuperacao de Senha, Formulario de Produto).
* **Como funciona:** O schema de validacao e definido de forma declarativa com Zod. O React Hook Form consome o schema via `zodResolver`, integrando validacao em tempo real com performance otimizada (sem re-renders desnecessarios).
* **Vantagem:** Os tipos TypeScript sao inferidos automaticamente do schema Zod, eliminando duplicidade de tipagem.
* **Exemplo conceitual (Formulario de Login):**
  ```tsx
  // Definicao do schema e tipos inferidos
  const loginSchema = z.object({
    email: z.string().email('Informe um e-mail valido.'),
    password: z.string().min(6, 'A senha deve ter no minimo 6 caracteres.'),
  });

  type LoginFormData = z.infer<typeof loginSchema>;

  // Uso no componente
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });
  ```

---

## 4. Padroes de Estilizacao (CSS)

### CSS Modules + Design Tokens

* **Onde e usado:** Em todos os componentes da aplicacao.
* **Como funciona:** Cada componente possui seu proprio arquivo `.module.css` com estilos isolados. As variaveis de design (cores, tipografia, espacamentos, sombras) sao definidas centralmente em `src/styles/tokens.css` como variaveis CSS nativas (`--var-name`).
* **Regra do Projeto:** Nenhum valor de cor, fonte ou espacamento deve ser escrito diretamente no CSS dos componentes. Todos os valores devem referenciar os design tokens.
* **Exemplo:**
  ```css
  /* src/styles/tokens.css - Design Tokens Globais */
  :root {
    --color-primary: hsl(28, 90%, 48%);     /* Laranja Fogos Aguia */
    --color-surface: hsl(220, 15%, 10%);    /* Fundo dark */
    --font-sans: 'Inter', sans-serif;
    --radius-md: 0.5rem;
    --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.3);
  }

  /* src/features/products/components/ProductCard.module.css */
  .card {
    background: var(--color-surface);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-card);
    transition: transform 0.2s ease;
  }

  .card:hover {
    transform: translateY(-4px);
  }
  ```

---

## 5. Padroes de Comunicacao com a API

### Service Layer Pattern

* **Onde e usado:** Em todas as chamadas ao backend.
* **Como funciona:** Cada feature possui seu proprio arquivo de servico (`productService.ts`, `authService.ts`) que encapsula todas as chamadas HTTP. Os servicos utilizam a instancia central `api.ts` (que ja possui os interceptors de autenticacao configurados).
* **Regra do Projeto:** Componentes e hooks nunca devem usar `fetch` ou `axios` diretamente. Toda chamada HTTP deve passar por um servico.
* **Exemplo conceitual:**
  ```tsx
  // src/features/products/services/productService.ts
  import { api } from '@/services/api';
  import type { Product, ProductFilters } from '@/types/product.types';

  export const productService = {
    getAll: (filters: ProductFilters): Promise<Product[]> =>
      api.get('/api/products', { params: filters }).then(res => res.data),

    getById: (id: number): Promise<Product> =>
      api.get(`/api/products/${id}`).then(res => res.data),

    create: (data: ProductCreateRequest): Promise<Product> =>
      api.post('/api/products', data).then(res => res.data),

    toggleStatus: (id: number): Promise<void> =>
      api.patch(`/api/products/${id}/status`),
  };
  ```

---

## 6. Padroes de UX e Feedback Visual

### Skeleton Screen Pattern

* **Onde e usado:** Na listagem de produtos do catalogo e no dashboard administrativo, durante o carregamento dos dados.
* **Como funciona:** Um componente `Skeleton` renderiza blocos cinzas animados com o mesmo layout dos dados reais, criando a percepcao de carregamento imediato sem exibir um spinner generico.

### URL State Pattern (Sincronizacao de Filtros com Query Params)

* **Onde e usado:** Na pagina de catalogo com filtros de busca.
* **Como funciona:** O estado dos filtros (categoria, preco, ordenacao) e sincronizado com os Query Params da URL via `useSearchParams` e `useRouter` do Next.js. Isso permite que links filtrados sejam compartilhados e que o botao "voltar" do navegador funcione corretamente.
* **Vantagem:** O usuario pode copiar e compartilhar uma URL filtrada com outra pessoa, que vera exatamente os mesmos produtos.
