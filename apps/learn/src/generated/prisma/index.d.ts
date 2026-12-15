
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model OwnerProfile
 * 
 */
export type OwnerProfile = $Result.DefaultSelection<Prisma.$OwnerProfilePayload>
/**
 * Model Materi
 * 
 */
export type Materi = $Result.DefaultSelection<Prisma.$MateriPayload>
/**
 * Model StudySession
 * 
 */
export type StudySession = $Result.DefaultSelection<Prisma.$StudySessionPayload>
/**
 * Model SocialAccount
 * 
 */
export type SocialAccount = $Result.DefaultSelection<Prisma.$SocialAccountPayload>
/**
 * Model ExperienceItem
 * 
 */
export type ExperienceItem = $Result.DefaultSelection<Prisma.$ExperienceItemPayload>
/**
 * Model DiscoveryItem
 * 
 */
export type DiscoveryItem = $Result.DefaultSelection<Prisma.$DiscoveryItemPayload>
/**
 * Model GeneralThread
 * 
 */
export type GeneralThread = $Result.DefaultSelection<Prisma.$GeneralThreadPayload>
/**
 * Model GeneralMessage
 * 
 */
export type GeneralMessage = $Result.DefaultSelection<Prisma.$GeneralMessagePayload>
/**
 * Model SyncLog
 * 
 */
export type SyncLog = $Result.DefaultSelection<Prisma.$SyncLogPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more OwnerProfiles
 * const ownerProfiles = await prisma.ownerProfile.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more OwnerProfiles
   * const ownerProfiles = await prisma.ownerProfile.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.ownerProfile`: Exposes CRUD operations for the **OwnerProfile** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OwnerProfiles
    * const ownerProfiles = await prisma.ownerProfile.findMany()
    * ```
    */
  get ownerProfile(): Prisma.OwnerProfileDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.materi`: Exposes CRUD operations for the **Materi** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Materis
    * const materis = await prisma.materi.findMany()
    * ```
    */
  get materi(): Prisma.MateriDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.studySession`: Exposes CRUD operations for the **StudySession** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more StudySessions
    * const studySessions = await prisma.studySession.findMany()
    * ```
    */
  get studySession(): Prisma.StudySessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.socialAccount`: Exposes CRUD operations for the **SocialAccount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SocialAccounts
    * const socialAccounts = await prisma.socialAccount.findMany()
    * ```
    */
  get socialAccount(): Prisma.SocialAccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.experienceItem`: Exposes CRUD operations for the **ExperienceItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExperienceItems
    * const experienceItems = await prisma.experienceItem.findMany()
    * ```
    */
  get experienceItem(): Prisma.ExperienceItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.discoveryItem`: Exposes CRUD operations for the **DiscoveryItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DiscoveryItems
    * const discoveryItems = await prisma.discoveryItem.findMany()
    * ```
    */
  get discoveryItem(): Prisma.DiscoveryItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.generalThread`: Exposes CRUD operations for the **GeneralThread** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GeneralThreads
    * const generalThreads = await prisma.generalThread.findMany()
    * ```
    */
  get generalThread(): Prisma.GeneralThreadDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.generalMessage`: Exposes CRUD operations for the **GeneralMessage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GeneralMessages
    * const generalMessages = await prisma.generalMessage.findMany()
    * ```
    */
  get generalMessage(): Prisma.GeneralMessageDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.syncLog`: Exposes CRUD operations for the **SyncLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SyncLogs
    * const syncLogs = await prisma.syncLog.findMany()
    * ```
    */
  get syncLog(): Prisma.SyncLogDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    OwnerProfile: 'OwnerProfile',
    Materi: 'Materi',
    StudySession: 'StudySession',
    SocialAccount: 'SocialAccount',
    ExperienceItem: 'ExperienceItem',
    DiscoveryItem: 'DiscoveryItem',
    GeneralThread: 'GeneralThread',
    GeneralMessage: 'GeneralMessage',
    SyncLog: 'SyncLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "ownerProfile" | "materi" | "studySession" | "socialAccount" | "experienceItem" | "discoveryItem" | "generalThread" | "generalMessage" | "syncLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      OwnerProfile: {
        payload: Prisma.$OwnerProfilePayload<ExtArgs>
        fields: Prisma.OwnerProfileFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OwnerProfileFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerProfilePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OwnerProfileFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerProfilePayload>
          }
          findFirst: {
            args: Prisma.OwnerProfileFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerProfilePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OwnerProfileFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerProfilePayload>
          }
          findMany: {
            args: Prisma.OwnerProfileFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerProfilePayload>[]
          }
          create: {
            args: Prisma.OwnerProfileCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerProfilePayload>
          }
          createMany: {
            args: Prisma.OwnerProfileCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OwnerProfileCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerProfilePayload>[]
          }
          delete: {
            args: Prisma.OwnerProfileDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerProfilePayload>
          }
          update: {
            args: Prisma.OwnerProfileUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerProfilePayload>
          }
          deleteMany: {
            args: Prisma.OwnerProfileDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OwnerProfileUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OwnerProfileUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerProfilePayload>[]
          }
          upsert: {
            args: Prisma.OwnerProfileUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerProfilePayload>
          }
          aggregate: {
            args: Prisma.OwnerProfileAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOwnerProfile>
          }
          groupBy: {
            args: Prisma.OwnerProfileGroupByArgs<ExtArgs>
            result: $Utils.Optional<OwnerProfileGroupByOutputType>[]
          }
          count: {
            args: Prisma.OwnerProfileCountArgs<ExtArgs>
            result: $Utils.Optional<OwnerProfileCountAggregateOutputType> | number
          }
        }
      }
      Materi: {
        payload: Prisma.$MateriPayload<ExtArgs>
        fields: Prisma.MateriFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MateriFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MateriFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriPayload>
          }
          findFirst: {
            args: Prisma.MateriFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MateriFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriPayload>
          }
          findMany: {
            args: Prisma.MateriFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriPayload>[]
          }
          create: {
            args: Prisma.MateriCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriPayload>
          }
          createMany: {
            args: Prisma.MateriCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MateriCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriPayload>[]
          }
          delete: {
            args: Prisma.MateriDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriPayload>
          }
          update: {
            args: Prisma.MateriUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriPayload>
          }
          deleteMany: {
            args: Prisma.MateriDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MateriUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MateriUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriPayload>[]
          }
          upsert: {
            args: Prisma.MateriUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriPayload>
          }
          aggregate: {
            args: Prisma.MateriAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMateri>
          }
          groupBy: {
            args: Prisma.MateriGroupByArgs<ExtArgs>
            result: $Utils.Optional<MateriGroupByOutputType>[]
          }
          count: {
            args: Prisma.MateriCountArgs<ExtArgs>
            result: $Utils.Optional<MateriCountAggregateOutputType> | number
          }
        }
      }
      StudySession: {
        payload: Prisma.$StudySessionPayload<ExtArgs>
        fields: Prisma.StudySessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StudySessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudySessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StudySessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudySessionPayload>
          }
          findFirst: {
            args: Prisma.StudySessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudySessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StudySessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudySessionPayload>
          }
          findMany: {
            args: Prisma.StudySessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudySessionPayload>[]
          }
          create: {
            args: Prisma.StudySessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudySessionPayload>
          }
          createMany: {
            args: Prisma.StudySessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StudySessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudySessionPayload>[]
          }
          delete: {
            args: Prisma.StudySessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudySessionPayload>
          }
          update: {
            args: Prisma.StudySessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudySessionPayload>
          }
          deleteMany: {
            args: Prisma.StudySessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StudySessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StudySessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudySessionPayload>[]
          }
          upsert: {
            args: Prisma.StudySessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudySessionPayload>
          }
          aggregate: {
            args: Prisma.StudySessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudySession>
          }
          groupBy: {
            args: Prisma.StudySessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudySessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.StudySessionCountArgs<ExtArgs>
            result: $Utils.Optional<StudySessionCountAggregateOutputType> | number
          }
        }
      }
      SocialAccount: {
        payload: Prisma.$SocialAccountPayload<ExtArgs>
        fields: Prisma.SocialAccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SocialAccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SocialAccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SocialAccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SocialAccountPayload>
          }
          findFirst: {
            args: Prisma.SocialAccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SocialAccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SocialAccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SocialAccountPayload>
          }
          findMany: {
            args: Prisma.SocialAccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SocialAccountPayload>[]
          }
          create: {
            args: Prisma.SocialAccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SocialAccountPayload>
          }
          createMany: {
            args: Prisma.SocialAccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SocialAccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SocialAccountPayload>[]
          }
          delete: {
            args: Prisma.SocialAccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SocialAccountPayload>
          }
          update: {
            args: Prisma.SocialAccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SocialAccountPayload>
          }
          deleteMany: {
            args: Prisma.SocialAccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SocialAccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SocialAccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SocialAccountPayload>[]
          }
          upsert: {
            args: Prisma.SocialAccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SocialAccountPayload>
          }
          aggregate: {
            args: Prisma.SocialAccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSocialAccount>
          }
          groupBy: {
            args: Prisma.SocialAccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<SocialAccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.SocialAccountCountArgs<ExtArgs>
            result: $Utils.Optional<SocialAccountCountAggregateOutputType> | number
          }
        }
      }
      ExperienceItem: {
        payload: Prisma.$ExperienceItemPayload<ExtArgs>
        fields: Prisma.ExperienceItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExperienceItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperienceItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExperienceItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperienceItemPayload>
          }
          findFirst: {
            args: Prisma.ExperienceItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperienceItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExperienceItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperienceItemPayload>
          }
          findMany: {
            args: Prisma.ExperienceItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperienceItemPayload>[]
          }
          create: {
            args: Prisma.ExperienceItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperienceItemPayload>
          }
          createMany: {
            args: Prisma.ExperienceItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExperienceItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperienceItemPayload>[]
          }
          delete: {
            args: Prisma.ExperienceItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperienceItemPayload>
          }
          update: {
            args: Prisma.ExperienceItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperienceItemPayload>
          }
          deleteMany: {
            args: Prisma.ExperienceItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExperienceItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExperienceItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperienceItemPayload>[]
          }
          upsert: {
            args: Prisma.ExperienceItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperienceItemPayload>
          }
          aggregate: {
            args: Prisma.ExperienceItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExperienceItem>
          }
          groupBy: {
            args: Prisma.ExperienceItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExperienceItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExperienceItemCountArgs<ExtArgs>
            result: $Utils.Optional<ExperienceItemCountAggregateOutputType> | number
          }
        }
      }
      DiscoveryItem: {
        payload: Prisma.$DiscoveryItemPayload<ExtArgs>
        fields: Prisma.DiscoveryItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DiscoveryItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DiscoveryItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryItemPayload>
          }
          findFirst: {
            args: Prisma.DiscoveryItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DiscoveryItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryItemPayload>
          }
          findMany: {
            args: Prisma.DiscoveryItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryItemPayload>[]
          }
          create: {
            args: Prisma.DiscoveryItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryItemPayload>
          }
          createMany: {
            args: Prisma.DiscoveryItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DiscoveryItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryItemPayload>[]
          }
          delete: {
            args: Prisma.DiscoveryItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryItemPayload>
          }
          update: {
            args: Prisma.DiscoveryItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryItemPayload>
          }
          deleteMany: {
            args: Prisma.DiscoveryItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DiscoveryItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DiscoveryItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryItemPayload>[]
          }
          upsert: {
            args: Prisma.DiscoveryItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DiscoveryItemPayload>
          }
          aggregate: {
            args: Prisma.DiscoveryItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDiscoveryItem>
          }
          groupBy: {
            args: Prisma.DiscoveryItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<DiscoveryItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.DiscoveryItemCountArgs<ExtArgs>
            result: $Utils.Optional<DiscoveryItemCountAggregateOutputType> | number
          }
        }
      }
      GeneralThread: {
        payload: Prisma.$GeneralThreadPayload<ExtArgs>
        fields: Prisma.GeneralThreadFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GeneralThreadFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralThreadPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GeneralThreadFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralThreadPayload>
          }
          findFirst: {
            args: Prisma.GeneralThreadFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralThreadPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GeneralThreadFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralThreadPayload>
          }
          findMany: {
            args: Prisma.GeneralThreadFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralThreadPayload>[]
          }
          create: {
            args: Prisma.GeneralThreadCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralThreadPayload>
          }
          createMany: {
            args: Prisma.GeneralThreadCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GeneralThreadCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralThreadPayload>[]
          }
          delete: {
            args: Prisma.GeneralThreadDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralThreadPayload>
          }
          update: {
            args: Prisma.GeneralThreadUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralThreadPayload>
          }
          deleteMany: {
            args: Prisma.GeneralThreadDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GeneralThreadUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GeneralThreadUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralThreadPayload>[]
          }
          upsert: {
            args: Prisma.GeneralThreadUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralThreadPayload>
          }
          aggregate: {
            args: Prisma.GeneralThreadAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGeneralThread>
          }
          groupBy: {
            args: Prisma.GeneralThreadGroupByArgs<ExtArgs>
            result: $Utils.Optional<GeneralThreadGroupByOutputType>[]
          }
          count: {
            args: Prisma.GeneralThreadCountArgs<ExtArgs>
            result: $Utils.Optional<GeneralThreadCountAggregateOutputType> | number
          }
        }
      }
      GeneralMessage: {
        payload: Prisma.$GeneralMessagePayload<ExtArgs>
        fields: Prisma.GeneralMessageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GeneralMessageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralMessagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GeneralMessageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralMessagePayload>
          }
          findFirst: {
            args: Prisma.GeneralMessageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralMessagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GeneralMessageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralMessagePayload>
          }
          findMany: {
            args: Prisma.GeneralMessageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralMessagePayload>[]
          }
          create: {
            args: Prisma.GeneralMessageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralMessagePayload>
          }
          createMany: {
            args: Prisma.GeneralMessageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GeneralMessageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralMessagePayload>[]
          }
          delete: {
            args: Prisma.GeneralMessageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralMessagePayload>
          }
          update: {
            args: Prisma.GeneralMessageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralMessagePayload>
          }
          deleteMany: {
            args: Prisma.GeneralMessageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GeneralMessageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GeneralMessageUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralMessagePayload>[]
          }
          upsert: {
            args: Prisma.GeneralMessageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GeneralMessagePayload>
          }
          aggregate: {
            args: Prisma.GeneralMessageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGeneralMessage>
          }
          groupBy: {
            args: Prisma.GeneralMessageGroupByArgs<ExtArgs>
            result: $Utils.Optional<GeneralMessageGroupByOutputType>[]
          }
          count: {
            args: Prisma.GeneralMessageCountArgs<ExtArgs>
            result: $Utils.Optional<GeneralMessageCountAggregateOutputType> | number
          }
        }
      }
      SyncLog: {
        payload: Prisma.$SyncLogPayload<ExtArgs>
        fields: Prisma.SyncLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SyncLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SyncLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SyncLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SyncLogPayload>
          }
          findFirst: {
            args: Prisma.SyncLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SyncLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SyncLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SyncLogPayload>
          }
          findMany: {
            args: Prisma.SyncLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SyncLogPayload>[]
          }
          create: {
            args: Prisma.SyncLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SyncLogPayload>
          }
          createMany: {
            args: Prisma.SyncLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SyncLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SyncLogPayload>[]
          }
          delete: {
            args: Prisma.SyncLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SyncLogPayload>
          }
          update: {
            args: Prisma.SyncLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SyncLogPayload>
          }
          deleteMany: {
            args: Prisma.SyncLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SyncLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SyncLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SyncLogPayload>[]
          }
          upsert: {
            args: Prisma.SyncLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SyncLogPayload>
          }
          aggregate: {
            args: Prisma.SyncLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSyncLog>
          }
          groupBy: {
            args: Prisma.SyncLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<SyncLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.SyncLogCountArgs<ExtArgs>
            result: $Utils.Optional<SyncLogCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    ownerProfile?: OwnerProfileOmit
    materi?: MateriOmit
    studySession?: StudySessionOmit
    socialAccount?: SocialAccountOmit
    experienceItem?: ExperienceItemOmit
    discoveryItem?: DiscoveryItemOmit
    generalThread?: GeneralThreadOmit
    generalMessage?: GeneralMessageOmit
    syncLog?: SyncLogOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type MateriCountOutputType
   */

  export type MateriCountOutputType = {
    studySessions: number
  }

  export type MateriCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    studySessions?: boolean | MateriCountOutputTypeCountStudySessionsArgs
  }

  // Custom InputTypes
  /**
   * MateriCountOutputType without action
   */
  export type MateriCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MateriCountOutputType
     */
    select?: MateriCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MateriCountOutputType without action
   */
  export type MateriCountOutputTypeCountStudySessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudySessionWhereInput
  }


  /**
   * Count Type GeneralThreadCountOutputType
   */

  export type GeneralThreadCountOutputType = {
    messages: number
  }

  export type GeneralThreadCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    messages?: boolean | GeneralThreadCountOutputTypeCountMessagesArgs
  }

  // Custom InputTypes
  /**
   * GeneralThreadCountOutputType without action
   */
  export type GeneralThreadCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThreadCountOutputType
     */
    select?: GeneralThreadCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GeneralThreadCountOutputType without action
   */
  export type GeneralThreadCountOutputTypeCountMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GeneralMessageWhereInput
  }


  /**
   * Models
   */

  /**
   * Model OwnerProfile
   */

  export type AggregateOwnerProfile = {
    _count: OwnerProfileCountAggregateOutputType | null
    _avg: OwnerProfileAvgAggregateOutputType | null
    _sum: OwnerProfileSumAggregateOutputType | null
    _min: OwnerProfileMinAggregateOutputType | null
    _max: OwnerProfileMaxAggregateOutputType | null
  }

  export type OwnerProfileAvgAggregateOutputType = {
    id: number | null
  }

  export type OwnerProfileSumAggregateOutputType = {
    id: number | null
  }

  export type OwnerProfileMinAggregateOutputType = {
    id: number | null
    passwordHash: string | null
    name: string | null
    githubUsername: string | null
    major: string | null
    campus: string | null
    bio: string | null
    status: string | null
    photoUrl: string | null
    lightAlterPhotoUrl: string | null
    darkAlterPhotoUrl: string | null
    birthDate: string | null
    phone: string | null
    address: string | null
    personalEmail: string | null
    cvAccessCodeHash: string | null
    lastSyncedAt: Date | null
    updatedAt: Date | null
  }

  export type OwnerProfileMaxAggregateOutputType = {
    id: number | null
    passwordHash: string | null
    name: string | null
    githubUsername: string | null
    major: string | null
    campus: string | null
    bio: string | null
    status: string | null
    photoUrl: string | null
    lightAlterPhotoUrl: string | null
    darkAlterPhotoUrl: string | null
    birthDate: string | null
    phone: string | null
    address: string | null
    personalEmail: string | null
    cvAccessCodeHash: string | null
    lastSyncedAt: Date | null
    updatedAt: Date | null
  }

  export type OwnerProfileCountAggregateOutputType = {
    id: number
    passwordHash: number
    name: number
    githubUsername: number
    major: number
    campus: number
    bio: number
    status: number
    photoUrl: number
    lightAlterPhotoUrl: number
    darkAlterPhotoUrl: number
    birthDate: number
    phone: number
    address: number
    personalEmail: number
    cvAccessCodeHash: number
    lastSyncedAt: number
    updatedAt: number
    _all: number
  }


  export type OwnerProfileAvgAggregateInputType = {
    id?: true
  }

  export type OwnerProfileSumAggregateInputType = {
    id?: true
  }

  export type OwnerProfileMinAggregateInputType = {
    id?: true
    passwordHash?: true
    name?: true
    githubUsername?: true
    major?: true
    campus?: true
    bio?: true
    status?: true
    photoUrl?: true
    lightAlterPhotoUrl?: true
    darkAlterPhotoUrl?: true
    birthDate?: true
    phone?: true
    address?: true
    personalEmail?: true
    cvAccessCodeHash?: true
    lastSyncedAt?: true
    updatedAt?: true
  }

  export type OwnerProfileMaxAggregateInputType = {
    id?: true
    passwordHash?: true
    name?: true
    githubUsername?: true
    major?: true
    campus?: true
    bio?: true
    status?: true
    photoUrl?: true
    lightAlterPhotoUrl?: true
    darkAlterPhotoUrl?: true
    birthDate?: true
    phone?: true
    address?: true
    personalEmail?: true
    cvAccessCodeHash?: true
    lastSyncedAt?: true
    updatedAt?: true
  }

  export type OwnerProfileCountAggregateInputType = {
    id?: true
    passwordHash?: true
    name?: true
    githubUsername?: true
    major?: true
    campus?: true
    bio?: true
    status?: true
    photoUrl?: true
    lightAlterPhotoUrl?: true
    darkAlterPhotoUrl?: true
    birthDate?: true
    phone?: true
    address?: true
    personalEmail?: true
    cvAccessCodeHash?: true
    lastSyncedAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OwnerProfileAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OwnerProfile to aggregate.
     */
    where?: OwnerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OwnerProfiles to fetch.
     */
    orderBy?: OwnerProfileOrderByWithRelationInput | OwnerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OwnerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OwnerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OwnerProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OwnerProfiles
    **/
    _count?: true | OwnerProfileCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OwnerProfileAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OwnerProfileSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OwnerProfileMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OwnerProfileMaxAggregateInputType
  }

  export type GetOwnerProfileAggregateType<T extends OwnerProfileAggregateArgs> = {
        [P in keyof T & keyof AggregateOwnerProfile]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOwnerProfile[P]>
      : GetScalarType<T[P], AggregateOwnerProfile[P]>
  }




  export type OwnerProfileGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OwnerProfileWhereInput
    orderBy?: OwnerProfileOrderByWithAggregationInput | OwnerProfileOrderByWithAggregationInput[]
    by: OwnerProfileScalarFieldEnum[] | OwnerProfileScalarFieldEnum
    having?: OwnerProfileScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OwnerProfileCountAggregateInputType | true
    _avg?: OwnerProfileAvgAggregateInputType
    _sum?: OwnerProfileSumAggregateInputType
    _min?: OwnerProfileMinAggregateInputType
    _max?: OwnerProfileMaxAggregateInputType
  }

  export type OwnerProfileGroupByOutputType = {
    id: number
    passwordHash: string
    name: string
    githubUsername: string
    major: string
    campus: string
    bio: string
    status: string
    photoUrl: string | null
    lightAlterPhotoUrl: string | null
    darkAlterPhotoUrl: string | null
    birthDate: string
    phone: string
    address: string
    personalEmail: string
    cvAccessCodeHash: string
    lastSyncedAt: Date | null
    updatedAt: Date
    _count: OwnerProfileCountAggregateOutputType | null
    _avg: OwnerProfileAvgAggregateOutputType | null
    _sum: OwnerProfileSumAggregateOutputType | null
    _min: OwnerProfileMinAggregateOutputType | null
    _max: OwnerProfileMaxAggregateOutputType | null
  }

  type GetOwnerProfileGroupByPayload<T extends OwnerProfileGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OwnerProfileGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OwnerProfileGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OwnerProfileGroupByOutputType[P]>
            : GetScalarType<T[P], OwnerProfileGroupByOutputType[P]>
        }
      >
    >


  export type OwnerProfileSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    passwordHash?: boolean
    name?: boolean
    githubUsername?: boolean
    major?: boolean
    campus?: boolean
    bio?: boolean
    status?: boolean
    photoUrl?: boolean
    lightAlterPhotoUrl?: boolean
    darkAlterPhotoUrl?: boolean
    birthDate?: boolean
    phone?: boolean
    address?: boolean
    personalEmail?: boolean
    cvAccessCodeHash?: boolean
    lastSyncedAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["ownerProfile"]>

  export type OwnerProfileSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    passwordHash?: boolean
    name?: boolean
    githubUsername?: boolean
    major?: boolean
    campus?: boolean
    bio?: boolean
    status?: boolean
    photoUrl?: boolean
    lightAlterPhotoUrl?: boolean
    darkAlterPhotoUrl?: boolean
    birthDate?: boolean
    phone?: boolean
    address?: boolean
    personalEmail?: boolean
    cvAccessCodeHash?: boolean
    lastSyncedAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["ownerProfile"]>

  export type OwnerProfileSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    passwordHash?: boolean
    name?: boolean
    githubUsername?: boolean
    major?: boolean
    campus?: boolean
    bio?: boolean
    status?: boolean
    photoUrl?: boolean
    lightAlterPhotoUrl?: boolean
    darkAlterPhotoUrl?: boolean
    birthDate?: boolean
    phone?: boolean
    address?: boolean
    personalEmail?: boolean
    cvAccessCodeHash?: boolean
    lastSyncedAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["ownerProfile"]>

  export type OwnerProfileSelectScalar = {
    id?: boolean
    passwordHash?: boolean
    name?: boolean
    githubUsername?: boolean
    major?: boolean
    campus?: boolean
    bio?: boolean
    status?: boolean
    photoUrl?: boolean
    lightAlterPhotoUrl?: boolean
    darkAlterPhotoUrl?: boolean
    birthDate?: boolean
    phone?: boolean
    address?: boolean
    personalEmail?: boolean
    cvAccessCodeHash?: boolean
    lastSyncedAt?: boolean
    updatedAt?: boolean
  }

  export type OwnerProfileOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "passwordHash" | "name" | "githubUsername" | "major" | "campus" | "bio" | "status" | "photoUrl" | "lightAlterPhotoUrl" | "darkAlterPhotoUrl" | "birthDate" | "phone" | "address" | "personalEmail" | "cvAccessCodeHash" | "lastSyncedAt" | "updatedAt", ExtArgs["result"]["ownerProfile"]>

  export type $OwnerProfilePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OwnerProfile"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      passwordHash: string
      name: string
      githubUsername: string
      major: string
      campus: string
      bio: string
      status: string
      photoUrl: string | null
      lightAlterPhotoUrl: string | null
      darkAlterPhotoUrl: string | null
      birthDate: string
      phone: string
      address: string
      personalEmail: string
      cvAccessCodeHash: string
      lastSyncedAt: Date | null
      updatedAt: Date
    }, ExtArgs["result"]["ownerProfile"]>
    composites: {}
  }

  type OwnerProfileGetPayload<S extends boolean | null | undefined | OwnerProfileDefaultArgs> = $Result.GetResult<Prisma.$OwnerProfilePayload, S>

  type OwnerProfileCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OwnerProfileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OwnerProfileCountAggregateInputType | true
    }

  export interface OwnerProfileDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OwnerProfile'], meta: { name: 'OwnerProfile' } }
    /**
     * Find zero or one OwnerProfile that matches the filter.
     * @param {OwnerProfileFindUniqueArgs} args - Arguments to find a OwnerProfile
     * @example
     * // Get one OwnerProfile
     * const ownerProfile = await prisma.ownerProfile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OwnerProfileFindUniqueArgs>(args: SelectSubset<T, OwnerProfileFindUniqueArgs<ExtArgs>>): Prisma__OwnerProfileClient<$Result.GetResult<Prisma.$OwnerProfilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OwnerProfile that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OwnerProfileFindUniqueOrThrowArgs} args - Arguments to find a OwnerProfile
     * @example
     * // Get one OwnerProfile
     * const ownerProfile = await prisma.ownerProfile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OwnerProfileFindUniqueOrThrowArgs>(args: SelectSubset<T, OwnerProfileFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OwnerProfileClient<$Result.GetResult<Prisma.$OwnerProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OwnerProfile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerProfileFindFirstArgs} args - Arguments to find a OwnerProfile
     * @example
     * // Get one OwnerProfile
     * const ownerProfile = await prisma.ownerProfile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OwnerProfileFindFirstArgs>(args?: SelectSubset<T, OwnerProfileFindFirstArgs<ExtArgs>>): Prisma__OwnerProfileClient<$Result.GetResult<Prisma.$OwnerProfilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OwnerProfile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerProfileFindFirstOrThrowArgs} args - Arguments to find a OwnerProfile
     * @example
     * // Get one OwnerProfile
     * const ownerProfile = await prisma.ownerProfile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OwnerProfileFindFirstOrThrowArgs>(args?: SelectSubset<T, OwnerProfileFindFirstOrThrowArgs<ExtArgs>>): Prisma__OwnerProfileClient<$Result.GetResult<Prisma.$OwnerProfilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OwnerProfiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerProfileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OwnerProfiles
     * const ownerProfiles = await prisma.ownerProfile.findMany()
     * 
     * // Get first 10 OwnerProfiles
     * const ownerProfiles = await prisma.ownerProfile.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ownerProfileWithIdOnly = await prisma.ownerProfile.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OwnerProfileFindManyArgs>(args?: SelectSubset<T, OwnerProfileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OwnerProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OwnerProfile.
     * @param {OwnerProfileCreateArgs} args - Arguments to create a OwnerProfile.
     * @example
     * // Create one OwnerProfile
     * const OwnerProfile = await prisma.ownerProfile.create({
     *   data: {
     *     // ... data to create a OwnerProfile
     *   }
     * })
     * 
     */
    create<T extends OwnerProfileCreateArgs>(args: SelectSubset<T, OwnerProfileCreateArgs<ExtArgs>>): Prisma__OwnerProfileClient<$Result.GetResult<Prisma.$OwnerProfilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OwnerProfiles.
     * @param {OwnerProfileCreateManyArgs} args - Arguments to create many OwnerProfiles.
     * @example
     * // Create many OwnerProfiles
     * const ownerProfile = await prisma.ownerProfile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OwnerProfileCreateManyArgs>(args?: SelectSubset<T, OwnerProfileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OwnerProfiles and returns the data saved in the database.
     * @param {OwnerProfileCreateManyAndReturnArgs} args - Arguments to create many OwnerProfiles.
     * @example
     * // Create many OwnerProfiles
     * const ownerProfile = await prisma.ownerProfile.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OwnerProfiles and only return the `id`
     * const ownerProfileWithIdOnly = await prisma.ownerProfile.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OwnerProfileCreateManyAndReturnArgs>(args?: SelectSubset<T, OwnerProfileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OwnerProfilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OwnerProfile.
     * @param {OwnerProfileDeleteArgs} args - Arguments to delete one OwnerProfile.
     * @example
     * // Delete one OwnerProfile
     * const OwnerProfile = await prisma.ownerProfile.delete({
     *   where: {
     *     // ... filter to delete one OwnerProfile
     *   }
     * })
     * 
     */
    delete<T extends OwnerProfileDeleteArgs>(args: SelectSubset<T, OwnerProfileDeleteArgs<ExtArgs>>): Prisma__OwnerProfileClient<$Result.GetResult<Prisma.$OwnerProfilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OwnerProfile.
     * @param {OwnerProfileUpdateArgs} args - Arguments to update one OwnerProfile.
     * @example
     * // Update one OwnerProfile
     * const ownerProfile = await prisma.ownerProfile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OwnerProfileUpdateArgs>(args: SelectSubset<T, OwnerProfileUpdateArgs<ExtArgs>>): Prisma__OwnerProfileClient<$Result.GetResult<Prisma.$OwnerProfilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OwnerProfiles.
     * @param {OwnerProfileDeleteManyArgs} args - Arguments to filter OwnerProfiles to delete.
     * @example
     * // Delete a few OwnerProfiles
     * const { count } = await prisma.ownerProfile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OwnerProfileDeleteManyArgs>(args?: SelectSubset<T, OwnerProfileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OwnerProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerProfileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OwnerProfiles
     * const ownerProfile = await prisma.ownerProfile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OwnerProfileUpdateManyArgs>(args: SelectSubset<T, OwnerProfileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OwnerProfiles and returns the data updated in the database.
     * @param {OwnerProfileUpdateManyAndReturnArgs} args - Arguments to update many OwnerProfiles.
     * @example
     * // Update many OwnerProfiles
     * const ownerProfile = await prisma.ownerProfile.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OwnerProfiles and only return the `id`
     * const ownerProfileWithIdOnly = await prisma.ownerProfile.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends OwnerProfileUpdateManyAndReturnArgs>(args: SelectSubset<T, OwnerProfileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OwnerProfilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OwnerProfile.
     * @param {OwnerProfileUpsertArgs} args - Arguments to update or create a OwnerProfile.
     * @example
     * // Update or create a OwnerProfile
     * const ownerProfile = await prisma.ownerProfile.upsert({
     *   create: {
     *     // ... data to create a OwnerProfile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OwnerProfile we want to update
     *   }
     * })
     */
    upsert<T extends OwnerProfileUpsertArgs>(args: SelectSubset<T, OwnerProfileUpsertArgs<ExtArgs>>): Prisma__OwnerProfileClient<$Result.GetResult<Prisma.$OwnerProfilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OwnerProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerProfileCountArgs} args - Arguments to filter OwnerProfiles to count.
     * @example
     * // Count the number of OwnerProfiles
     * const count = await prisma.ownerProfile.count({
     *   where: {
     *     // ... the filter for the OwnerProfiles we want to count
     *   }
     * })
    **/
    count<T extends OwnerProfileCountArgs>(
      args?: Subset<T, OwnerProfileCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OwnerProfileCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OwnerProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerProfileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OwnerProfileAggregateArgs>(args: Subset<T, OwnerProfileAggregateArgs>): Prisma.PrismaPromise<GetOwnerProfileAggregateType<T>>

    /**
     * Group by OwnerProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerProfileGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OwnerProfileGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OwnerProfileGroupByArgs['orderBy'] }
        : { orderBy?: OwnerProfileGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OwnerProfileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOwnerProfileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OwnerProfile model
   */
  readonly fields: OwnerProfileFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OwnerProfile.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OwnerProfileClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OwnerProfile model
   */
  interface OwnerProfileFieldRefs {
    readonly id: FieldRef<"OwnerProfile", 'Int'>
    readonly passwordHash: FieldRef<"OwnerProfile", 'String'>
    readonly name: FieldRef<"OwnerProfile", 'String'>
    readonly githubUsername: FieldRef<"OwnerProfile", 'String'>
    readonly major: FieldRef<"OwnerProfile", 'String'>
    readonly campus: FieldRef<"OwnerProfile", 'String'>
    readonly bio: FieldRef<"OwnerProfile", 'String'>
    readonly status: FieldRef<"OwnerProfile", 'String'>
    readonly photoUrl: FieldRef<"OwnerProfile", 'String'>
    readonly lightAlterPhotoUrl: FieldRef<"OwnerProfile", 'String'>
    readonly darkAlterPhotoUrl: FieldRef<"OwnerProfile", 'String'>
    readonly birthDate: FieldRef<"OwnerProfile", 'String'>
    readonly phone: FieldRef<"OwnerProfile", 'String'>
    readonly address: FieldRef<"OwnerProfile", 'String'>
    readonly personalEmail: FieldRef<"OwnerProfile", 'String'>
    readonly cvAccessCodeHash: FieldRef<"OwnerProfile", 'String'>
    readonly lastSyncedAt: FieldRef<"OwnerProfile", 'DateTime'>
    readonly updatedAt: FieldRef<"OwnerProfile", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OwnerProfile findUnique
   */
  export type OwnerProfileFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
    /**
     * Filter, which OwnerProfile to fetch.
     */
    where: OwnerProfileWhereUniqueInput
  }

  /**
   * OwnerProfile findUniqueOrThrow
   */
  export type OwnerProfileFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
    /**
     * Filter, which OwnerProfile to fetch.
     */
    where: OwnerProfileWhereUniqueInput
  }

  /**
   * OwnerProfile findFirst
   */
  export type OwnerProfileFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
    /**
     * Filter, which OwnerProfile to fetch.
     */
    where?: OwnerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OwnerProfiles to fetch.
     */
    orderBy?: OwnerProfileOrderByWithRelationInput | OwnerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OwnerProfiles.
     */
    cursor?: OwnerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OwnerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OwnerProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OwnerProfiles.
     */
    distinct?: OwnerProfileScalarFieldEnum | OwnerProfileScalarFieldEnum[]
  }

  /**
   * OwnerProfile findFirstOrThrow
   */
  export type OwnerProfileFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
    /**
     * Filter, which OwnerProfile to fetch.
     */
    where?: OwnerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OwnerProfiles to fetch.
     */
    orderBy?: OwnerProfileOrderByWithRelationInput | OwnerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OwnerProfiles.
     */
    cursor?: OwnerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OwnerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OwnerProfiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OwnerProfiles.
     */
    distinct?: OwnerProfileScalarFieldEnum | OwnerProfileScalarFieldEnum[]
  }

  /**
   * OwnerProfile findMany
   */
  export type OwnerProfileFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
    /**
     * Filter, which OwnerProfiles to fetch.
     */
    where?: OwnerProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OwnerProfiles to fetch.
     */
    orderBy?: OwnerProfileOrderByWithRelationInput | OwnerProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OwnerProfiles.
     */
    cursor?: OwnerProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OwnerProfiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OwnerProfiles.
     */
    skip?: number
    distinct?: OwnerProfileScalarFieldEnum | OwnerProfileScalarFieldEnum[]
  }

  /**
   * OwnerProfile create
   */
  export type OwnerProfileCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
    /**
     * The data needed to create a OwnerProfile.
     */
    data: XOR<OwnerProfileCreateInput, OwnerProfileUncheckedCreateInput>
  }

  /**
   * OwnerProfile createMany
   */
  export type OwnerProfileCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OwnerProfiles.
     */
    data: OwnerProfileCreateManyInput | OwnerProfileCreateManyInput[]
  }

  /**
   * OwnerProfile createManyAndReturn
   */
  export type OwnerProfileCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
    /**
     * The data used to create many OwnerProfiles.
     */
    data: OwnerProfileCreateManyInput | OwnerProfileCreateManyInput[]
  }

  /**
   * OwnerProfile update
   */
  export type OwnerProfileUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
    /**
     * The data needed to update a OwnerProfile.
     */
    data: XOR<OwnerProfileUpdateInput, OwnerProfileUncheckedUpdateInput>
    /**
     * Choose, which OwnerProfile to update.
     */
    where: OwnerProfileWhereUniqueInput
  }

  /**
   * OwnerProfile updateMany
   */
  export type OwnerProfileUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OwnerProfiles.
     */
    data: XOR<OwnerProfileUpdateManyMutationInput, OwnerProfileUncheckedUpdateManyInput>
    /**
     * Filter which OwnerProfiles to update
     */
    where?: OwnerProfileWhereInput
    /**
     * Limit how many OwnerProfiles to update.
     */
    limit?: number
  }

  /**
   * OwnerProfile updateManyAndReturn
   */
  export type OwnerProfileUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
    /**
     * The data used to update OwnerProfiles.
     */
    data: XOR<OwnerProfileUpdateManyMutationInput, OwnerProfileUncheckedUpdateManyInput>
    /**
     * Filter which OwnerProfiles to update
     */
    where?: OwnerProfileWhereInput
    /**
     * Limit how many OwnerProfiles to update.
     */
    limit?: number
  }

  /**
   * OwnerProfile upsert
   */
  export type OwnerProfileUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
    /**
     * The filter to search for the OwnerProfile to update in case it exists.
     */
    where: OwnerProfileWhereUniqueInput
    /**
     * In case the OwnerProfile found by the `where` argument doesn't exist, create a new OwnerProfile with this data.
     */
    create: XOR<OwnerProfileCreateInput, OwnerProfileUncheckedCreateInput>
    /**
     * In case the OwnerProfile was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OwnerProfileUpdateInput, OwnerProfileUncheckedUpdateInput>
  }

  /**
   * OwnerProfile delete
   */
  export type OwnerProfileDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
    /**
     * Filter which OwnerProfile to delete.
     */
    where: OwnerProfileWhereUniqueInput
  }

  /**
   * OwnerProfile deleteMany
   */
  export type OwnerProfileDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OwnerProfiles to delete
     */
    where?: OwnerProfileWhereInput
    /**
     * Limit how many OwnerProfiles to delete.
     */
    limit?: number
  }

  /**
   * OwnerProfile without action
   */
  export type OwnerProfileDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OwnerProfile
     */
    select?: OwnerProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OwnerProfile
     */
    omit?: OwnerProfileOmit<ExtArgs> | null
  }


  /**
   * Model Materi
   */

  export type AggregateMateri = {
    _count: MateriCountAggregateOutputType | null
    _avg: MateriAvgAggregateOutputType | null
    _sum: MateriSumAggregateOutputType | null
    _min: MateriMinAggregateOutputType | null
    _max: MateriMaxAggregateOutputType | null
  }

  export type MateriAvgAggregateOutputType = {
    percent: number | null
    sessions: number | null
    lastDelta: number | null
    reviewIntervalDays: number | null
    order: number | null
  }

  export type MateriSumAggregateOutputType = {
    percent: number | null
    sessions: number | null
    lastDelta: number | null
    reviewIntervalDays: number | null
    order: number | null
  }

  export type MateriMinAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    description: string | null
    logoUrl: string | null
    percent: number | null
    sessions: number | null
    lastDelta: number | null
    level: string | null
    showOnPortfolio: boolean | null
    weakPointsJson: string | null
    nextReviewAt: Date | null
    reviewIntervalDays: number | null
    order: number | null
    updatedAt: Date | null
    createdAt: Date | null
  }

  export type MateriMaxAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
    description: string | null
    logoUrl: string | null
    percent: number | null
    sessions: number | null
    lastDelta: number | null
    level: string | null
    showOnPortfolio: boolean | null
    weakPointsJson: string | null
    nextReviewAt: Date | null
    reviewIntervalDays: number | null
    order: number | null
    updatedAt: Date | null
    createdAt: Date | null
  }

  export type MateriCountAggregateOutputType = {
    id: number
    name: number
    slug: number
    description: number
    logoUrl: number
    percent: number
    sessions: number
    lastDelta: number
    level: number
    showOnPortfolio: number
    weakPointsJson: number
    nextReviewAt: number
    reviewIntervalDays: number
    order: number
    updatedAt: number
    createdAt: number
    _all: number
  }


  export type MateriAvgAggregateInputType = {
    percent?: true
    sessions?: true
    lastDelta?: true
    reviewIntervalDays?: true
    order?: true
  }

  export type MateriSumAggregateInputType = {
    percent?: true
    sessions?: true
    lastDelta?: true
    reviewIntervalDays?: true
    order?: true
  }

  export type MateriMinAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    description?: true
    logoUrl?: true
    percent?: true
    sessions?: true
    lastDelta?: true
    level?: true
    showOnPortfolio?: true
    weakPointsJson?: true
    nextReviewAt?: true
    reviewIntervalDays?: true
    order?: true
    updatedAt?: true
    createdAt?: true
  }

  export type MateriMaxAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    description?: true
    logoUrl?: true
    percent?: true
    sessions?: true
    lastDelta?: true
    level?: true
    showOnPortfolio?: true
    weakPointsJson?: true
    nextReviewAt?: true
    reviewIntervalDays?: true
    order?: true
    updatedAt?: true
    createdAt?: true
  }

  export type MateriCountAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    description?: true
    logoUrl?: true
    percent?: true
    sessions?: true
    lastDelta?: true
    level?: true
    showOnPortfolio?: true
    weakPointsJson?: true
    nextReviewAt?: true
    reviewIntervalDays?: true
    order?: true
    updatedAt?: true
    createdAt?: true
    _all?: true
  }

  export type MateriAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Materi to aggregate.
     */
    where?: MateriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Materis to fetch.
     */
    orderBy?: MateriOrderByWithRelationInput | MateriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MateriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Materis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Materis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Materis
    **/
    _count?: true | MateriCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MateriAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MateriSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MateriMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MateriMaxAggregateInputType
  }

  export type GetMateriAggregateType<T extends MateriAggregateArgs> = {
        [P in keyof T & keyof AggregateMateri]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMateri[P]>
      : GetScalarType<T[P], AggregateMateri[P]>
  }




  export type MateriGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MateriWhereInput
    orderBy?: MateriOrderByWithAggregationInput | MateriOrderByWithAggregationInput[]
    by: MateriScalarFieldEnum[] | MateriScalarFieldEnum
    having?: MateriScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MateriCountAggregateInputType | true
    _avg?: MateriAvgAggregateInputType
    _sum?: MateriSumAggregateInputType
    _min?: MateriMinAggregateInputType
    _max?: MateriMaxAggregateInputType
  }

  export type MateriGroupByOutputType = {
    id: string
    name: string
    slug: string
    description: string
    logoUrl: string | null
    percent: number
    sessions: number
    lastDelta: number
    level: string
    showOnPortfolio: boolean
    weakPointsJson: string
    nextReviewAt: Date | null
    reviewIntervalDays: number
    order: number
    updatedAt: Date
    createdAt: Date
    _count: MateriCountAggregateOutputType | null
    _avg: MateriAvgAggregateOutputType | null
    _sum: MateriSumAggregateOutputType | null
    _min: MateriMinAggregateOutputType | null
    _max: MateriMaxAggregateOutputType | null
  }

  type GetMateriGroupByPayload<T extends MateriGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MateriGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MateriGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MateriGroupByOutputType[P]>
            : GetScalarType<T[P], MateriGroupByOutputType[P]>
        }
      >
    >


  export type MateriSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    logoUrl?: boolean
    percent?: boolean
    sessions?: boolean
    lastDelta?: boolean
    level?: boolean
    showOnPortfolio?: boolean
    weakPointsJson?: boolean
    nextReviewAt?: boolean
    reviewIntervalDays?: boolean
    order?: boolean
    updatedAt?: boolean
    createdAt?: boolean
    studySessions?: boolean | Materi$studySessionsArgs<ExtArgs>
    _count?: boolean | MateriCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materi"]>

  export type MateriSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    logoUrl?: boolean
    percent?: boolean
    sessions?: boolean
    lastDelta?: boolean
    level?: boolean
    showOnPortfolio?: boolean
    weakPointsJson?: boolean
    nextReviewAt?: boolean
    reviewIntervalDays?: boolean
    order?: boolean
    updatedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["materi"]>

  export type MateriSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    logoUrl?: boolean
    percent?: boolean
    sessions?: boolean
    lastDelta?: boolean
    level?: boolean
    showOnPortfolio?: boolean
    weakPointsJson?: boolean
    nextReviewAt?: boolean
    reviewIntervalDays?: boolean
    order?: boolean
    updatedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["materi"]>

  export type MateriSelectScalar = {
    id?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    logoUrl?: boolean
    percent?: boolean
    sessions?: boolean
    lastDelta?: boolean
    level?: boolean
    showOnPortfolio?: boolean
    weakPointsJson?: boolean
    nextReviewAt?: boolean
    reviewIntervalDays?: boolean
    order?: boolean
    updatedAt?: boolean
    createdAt?: boolean
  }

  export type MateriOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "slug" | "description" | "logoUrl" | "percent" | "sessions" | "lastDelta" | "level" | "showOnPortfolio" | "weakPointsJson" | "nextReviewAt" | "reviewIntervalDays" | "order" | "updatedAt" | "createdAt", ExtArgs["result"]["materi"]>
  export type MateriInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    studySessions?: boolean | Materi$studySessionsArgs<ExtArgs>
    _count?: boolean | MateriCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MateriIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type MateriIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $MateriPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Materi"
    objects: {
      studySessions: Prisma.$StudySessionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      slug: string
      description: string
      logoUrl: string | null
      percent: number
      sessions: number
      lastDelta: number
      level: string
      showOnPortfolio: boolean
      weakPointsJson: string
      nextReviewAt: Date | null
      reviewIntervalDays: number
      order: number
      updatedAt: Date
      createdAt: Date
    }, ExtArgs["result"]["materi"]>
    composites: {}
  }

  type MateriGetPayload<S extends boolean | null | undefined | MateriDefaultArgs> = $Result.GetResult<Prisma.$MateriPayload, S>

  type MateriCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MateriFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MateriCountAggregateInputType | true
    }

  export interface MateriDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Materi'], meta: { name: 'Materi' } }
    /**
     * Find zero or one Materi that matches the filter.
     * @param {MateriFindUniqueArgs} args - Arguments to find a Materi
     * @example
     * // Get one Materi
     * const materi = await prisma.materi.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MateriFindUniqueArgs>(args: SelectSubset<T, MateriFindUniqueArgs<ExtArgs>>): Prisma__MateriClient<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Materi that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MateriFindUniqueOrThrowArgs} args - Arguments to find a Materi
     * @example
     * // Get one Materi
     * const materi = await prisma.materi.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MateriFindUniqueOrThrowArgs>(args: SelectSubset<T, MateriFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MateriClient<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Materi that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriFindFirstArgs} args - Arguments to find a Materi
     * @example
     * // Get one Materi
     * const materi = await prisma.materi.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MateriFindFirstArgs>(args?: SelectSubset<T, MateriFindFirstArgs<ExtArgs>>): Prisma__MateriClient<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Materi that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriFindFirstOrThrowArgs} args - Arguments to find a Materi
     * @example
     * // Get one Materi
     * const materi = await prisma.materi.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MateriFindFirstOrThrowArgs>(args?: SelectSubset<T, MateriFindFirstOrThrowArgs<ExtArgs>>): Prisma__MateriClient<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Materis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Materis
     * const materis = await prisma.materi.findMany()
     * 
     * // Get first 10 Materis
     * const materis = await prisma.materi.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const materiWithIdOnly = await prisma.materi.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MateriFindManyArgs>(args?: SelectSubset<T, MateriFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Materi.
     * @param {MateriCreateArgs} args - Arguments to create a Materi.
     * @example
     * // Create one Materi
     * const Materi = await prisma.materi.create({
     *   data: {
     *     // ... data to create a Materi
     *   }
     * })
     * 
     */
    create<T extends MateriCreateArgs>(args: SelectSubset<T, MateriCreateArgs<ExtArgs>>): Prisma__MateriClient<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Materis.
     * @param {MateriCreateManyArgs} args - Arguments to create many Materis.
     * @example
     * // Create many Materis
     * const materi = await prisma.materi.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MateriCreateManyArgs>(args?: SelectSubset<T, MateriCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Materis and returns the data saved in the database.
     * @param {MateriCreateManyAndReturnArgs} args - Arguments to create many Materis.
     * @example
     * // Create many Materis
     * const materi = await prisma.materi.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Materis and only return the `id`
     * const materiWithIdOnly = await prisma.materi.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MateriCreateManyAndReturnArgs>(args?: SelectSubset<T, MateriCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Materi.
     * @param {MateriDeleteArgs} args - Arguments to delete one Materi.
     * @example
     * // Delete one Materi
     * const Materi = await prisma.materi.delete({
     *   where: {
     *     // ... filter to delete one Materi
     *   }
     * })
     * 
     */
    delete<T extends MateriDeleteArgs>(args: SelectSubset<T, MateriDeleteArgs<ExtArgs>>): Prisma__MateriClient<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Materi.
     * @param {MateriUpdateArgs} args - Arguments to update one Materi.
     * @example
     * // Update one Materi
     * const materi = await prisma.materi.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MateriUpdateArgs>(args: SelectSubset<T, MateriUpdateArgs<ExtArgs>>): Prisma__MateriClient<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Materis.
     * @param {MateriDeleteManyArgs} args - Arguments to filter Materis to delete.
     * @example
     * // Delete a few Materis
     * const { count } = await prisma.materi.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MateriDeleteManyArgs>(args?: SelectSubset<T, MateriDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Materis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Materis
     * const materi = await prisma.materi.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MateriUpdateManyArgs>(args: SelectSubset<T, MateriUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Materis and returns the data updated in the database.
     * @param {MateriUpdateManyAndReturnArgs} args - Arguments to update many Materis.
     * @example
     * // Update many Materis
     * const materi = await prisma.materi.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Materis and only return the `id`
     * const materiWithIdOnly = await prisma.materi.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MateriUpdateManyAndReturnArgs>(args: SelectSubset<T, MateriUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Materi.
     * @param {MateriUpsertArgs} args - Arguments to update or create a Materi.
     * @example
     * // Update or create a Materi
     * const materi = await prisma.materi.upsert({
     *   create: {
     *     // ... data to create a Materi
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Materi we want to update
     *   }
     * })
     */
    upsert<T extends MateriUpsertArgs>(args: SelectSubset<T, MateriUpsertArgs<ExtArgs>>): Prisma__MateriClient<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Materis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriCountArgs} args - Arguments to filter Materis to count.
     * @example
     * // Count the number of Materis
     * const count = await prisma.materi.count({
     *   where: {
     *     // ... the filter for the Materis we want to count
     *   }
     * })
    **/
    count<T extends MateriCountArgs>(
      args?: Subset<T, MateriCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MateriCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Materi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MateriAggregateArgs>(args: Subset<T, MateriAggregateArgs>): Prisma.PrismaPromise<GetMateriAggregateType<T>>

    /**
     * Group by Materi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MateriGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MateriGroupByArgs['orderBy'] }
        : { orderBy?: MateriGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MateriGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMateriGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Materi model
   */
  readonly fields: MateriFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Materi.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MateriClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    studySessions<T extends Materi$studySessionsArgs<ExtArgs> = {}>(args?: Subset<T, Materi$studySessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Materi model
   */
  interface MateriFieldRefs {
    readonly id: FieldRef<"Materi", 'String'>
    readonly name: FieldRef<"Materi", 'String'>
    readonly slug: FieldRef<"Materi", 'String'>
    readonly description: FieldRef<"Materi", 'String'>
    readonly logoUrl: FieldRef<"Materi", 'String'>
    readonly percent: FieldRef<"Materi", 'Float'>
    readonly sessions: FieldRef<"Materi", 'Int'>
    readonly lastDelta: FieldRef<"Materi", 'Float'>
    readonly level: FieldRef<"Materi", 'String'>
    readonly showOnPortfolio: FieldRef<"Materi", 'Boolean'>
    readonly weakPointsJson: FieldRef<"Materi", 'String'>
    readonly nextReviewAt: FieldRef<"Materi", 'DateTime'>
    readonly reviewIntervalDays: FieldRef<"Materi", 'Int'>
    readonly order: FieldRef<"Materi", 'Int'>
    readonly updatedAt: FieldRef<"Materi", 'DateTime'>
    readonly createdAt: FieldRef<"Materi", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Materi findUnique
   */
  export type MateriFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriInclude<ExtArgs> | null
    /**
     * Filter, which Materi to fetch.
     */
    where: MateriWhereUniqueInput
  }

  /**
   * Materi findUniqueOrThrow
   */
  export type MateriFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriInclude<ExtArgs> | null
    /**
     * Filter, which Materi to fetch.
     */
    where: MateriWhereUniqueInput
  }

  /**
   * Materi findFirst
   */
  export type MateriFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriInclude<ExtArgs> | null
    /**
     * Filter, which Materi to fetch.
     */
    where?: MateriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Materis to fetch.
     */
    orderBy?: MateriOrderByWithRelationInput | MateriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Materis.
     */
    cursor?: MateriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Materis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Materis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Materis.
     */
    distinct?: MateriScalarFieldEnum | MateriScalarFieldEnum[]
  }

  /**
   * Materi findFirstOrThrow
   */
  export type MateriFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriInclude<ExtArgs> | null
    /**
     * Filter, which Materi to fetch.
     */
    where?: MateriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Materis to fetch.
     */
    orderBy?: MateriOrderByWithRelationInput | MateriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Materis.
     */
    cursor?: MateriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Materis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Materis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Materis.
     */
    distinct?: MateriScalarFieldEnum | MateriScalarFieldEnum[]
  }

  /**
   * Materi findMany
   */
  export type MateriFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriInclude<ExtArgs> | null
    /**
     * Filter, which Materis to fetch.
     */
    where?: MateriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Materis to fetch.
     */
    orderBy?: MateriOrderByWithRelationInput | MateriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Materis.
     */
    cursor?: MateriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Materis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Materis.
     */
    skip?: number
    distinct?: MateriScalarFieldEnum | MateriScalarFieldEnum[]
  }

  /**
   * Materi create
   */
  export type MateriCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriInclude<ExtArgs> | null
    /**
     * The data needed to create a Materi.
     */
    data: XOR<MateriCreateInput, MateriUncheckedCreateInput>
  }

  /**
   * Materi createMany
   */
  export type MateriCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Materis.
     */
    data: MateriCreateManyInput | MateriCreateManyInput[]
  }

  /**
   * Materi createManyAndReturn
   */
  export type MateriCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * The data used to create many Materis.
     */
    data: MateriCreateManyInput | MateriCreateManyInput[]
  }

  /**
   * Materi update
   */
  export type MateriUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriInclude<ExtArgs> | null
    /**
     * The data needed to update a Materi.
     */
    data: XOR<MateriUpdateInput, MateriUncheckedUpdateInput>
    /**
     * Choose, which Materi to update.
     */
    where: MateriWhereUniqueInput
  }

  /**
   * Materi updateMany
   */
  export type MateriUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Materis.
     */
    data: XOR<MateriUpdateManyMutationInput, MateriUncheckedUpdateManyInput>
    /**
     * Filter which Materis to update
     */
    where?: MateriWhereInput
    /**
     * Limit how many Materis to update.
     */
    limit?: number
  }

  /**
   * Materi updateManyAndReturn
   */
  export type MateriUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * The data used to update Materis.
     */
    data: XOR<MateriUpdateManyMutationInput, MateriUncheckedUpdateManyInput>
    /**
     * Filter which Materis to update
     */
    where?: MateriWhereInput
    /**
     * Limit how many Materis to update.
     */
    limit?: number
  }

  /**
   * Materi upsert
   */
  export type MateriUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriInclude<ExtArgs> | null
    /**
     * The filter to search for the Materi to update in case it exists.
     */
    where: MateriWhereUniqueInput
    /**
     * In case the Materi found by the `where` argument doesn't exist, create a new Materi with this data.
     */
    create: XOR<MateriCreateInput, MateriUncheckedCreateInput>
    /**
     * In case the Materi was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MateriUpdateInput, MateriUncheckedUpdateInput>
  }

  /**
   * Materi delete
   */
  export type MateriDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriInclude<ExtArgs> | null
    /**
     * Filter which Materi to delete.
     */
    where: MateriWhereUniqueInput
  }

  /**
   * Materi deleteMany
   */
  export type MateriDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Materis to delete
     */
    where?: MateriWhereInput
    /**
     * Limit how many Materis to delete.
     */
    limit?: number
  }

  /**
   * Materi.studySessions
   */
  export type Materi$studySessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionInclude<ExtArgs> | null
    where?: StudySessionWhereInput
    orderBy?: StudySessionOrderByWithRelationInput | StudySessionOrderByWithRelationInput[]
    cursor?: StudySessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StudySessionScalarFieldEnum | StudySessionScalarFieldEnum[]
  }

  /**
   * Materi without action
   */
  export type MateriDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materi
     */
    select?: MateriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materi
     */
    omit?: MateriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriInclude<ExtArgs> | null
  }


  /**
   * Model StudySession
   */

  export type AggregateStudySession = {
    _count: StudySessionCountAggregateOutputType | null
    _avg: StudySessionAvgAggregateOutputType | null
    _sum: StudySessionSumAggregateOutputType | null
    _min: StudySessionMinAggregateOutputType | null
    _max: StudySessionMaxAggregateOutputType | null
  }

  export type StudySessionAvgAggregateOutputType = {
    score: number | null
    delta: number | null
  }

  export type StudySessionSumAggregateOutputType = {
    score: number | null
    delta: number | null
  }

  export type StudySessionMinAggregateOutputType = {
    id: string | null
    materiId: string | null
    videoUrl: string | null
    videoTitle: string | null
    platform: string | null
    difficulty: string | null
    topicMixJson: string | null
    score: number | null
    delta: number | null
    reason: string | null
    feedbackJson: string | null
    createdAt: Date | null
  }

  export type StudySessionMaxAggregateOutputType = {
    id: string | null
    materiId: string | null
    videoUrl: string | null
    videoTitle: string | null
    platform: string | null
    difficulty: string | null
    topicMixJson: string | null
    score: number | null
    delta: number | null
    reason: string | null
    feedbackJson: string | null
    createdAt: Date | null
  }

  export type StudySessionCountAggregateOutputType = {
    id: number
    materiId: number
    videoUrl: number
    videoTitle: number
    platform: number
    difficulty: number
    topicMixJson: number
    score: number
    delta: number
    reason: number
    feedbackJson: number
    createdAt: number
    _all: number
  }


  export type StudySessionAvgAggregateInputType = {
    score?: true
    delta?: true
  }

  export type StudySessionSumAggregateInputType = {
    score?: true
    delta?: true
  }

  export type StudySessionMinAggregateInputType = {
    id?: true
    materiId?: true
    videoUrl?: true
    videoTitle?: true
    platform?: true
    difficulty?: true
    topicMixJson?: true
    score?: true
    delta?: true
    reason?: true
    feedbackJson?: true
    createdAt?: true
  }

  export type StudySessionMaxAggregateInputType = {
    id?: true
    materiId?: true
    videoUrl?: true
    videoTitle?: true
    platform?: true
    difficulty?: true
    topicMixJson?: true
    score?: true
    delta?: true
    reason?: true
    feedbackJson?: true
    createdAt?: true
  }

  export type StudySessionCountAggregateInputType = {
    id?: true
    materiId?: true
    videoUrl?: true
    videoTitle?: true
    platform?: true
    difficulty?: true
    topicMixJson?: true
    score?: true
    delta?: true
    reason?: true
    feedbackJson?: true
    createdAt?: true
    _all?: true
  }

  export type StudySessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudySession to aggregate.
     */
    where?: StudySessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudySessions to fetch.
     */
    orderBy?: StudySessionOrderByWithRelationInput | StudySessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StudySessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudySessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudySessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned StudySessions
    **/
    _count?: true | StudySessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StudySessionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StudySessionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudySessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudySessionMaxAggregateInputType
  }

  export type GetStudySessionAggregateType<T extends StudySessionAggregateArgs> = {
        [P in keyof T & keyof AggregateStudySession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudySession[P]>
      : GetScalarType<T[P], AggregateStudySession[P]>
  }




  export type StudySessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudySessionWhereInput
    orderBy?: StudySessionOrderByWithAggregationInput | StudySessionOrderByWithAggregationInput[]
    by: StudySessionScalarFieldEnum[] | StudySessionScalarFieldEnum
    having?: StudySessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudySessionCountAggregateInputType | true
    _avg?: StudySessionAvgAggregateInputType
    _sum?: StudySessionSumAggregateInputType
    _min?: StudySessionMinAggregateInputType
    _max?: StudySessionMaxAggregateInputType
  }

  export type StudySessionGroupByOutputType = {
    id: string
    materiId: string
    videoUrl: string
    videoTitle: string
    platform: string
    difficulty: string
    topicMixJson: string
    score: number
    delta: number
    reason: string
    feedbackJson: string
    createdAt: Date
    _count: StudySessionCountAggregateOutputType | null
    _avg: StudySessionAvgAggregateOutputType | null
    _sum: StudySessionSumAggregateOutputType | null
    _min: StudySessionMinAggregateOutputType | null
    _max: StudySessionMaxAggregateOutputType | null
  }

  type GetStudySessionGroupByPayload<T extends StudySessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudySessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudySessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudySessionGroupByOutputType[P]>
            : GetScalarType<T[P], StudySessionGroupByOutputType[P]>
        }
      >
    >


  export type StudySessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    materiId?: boolean
    videoUrl?: boolean
    videoTitle?: boolean
    platform?: boolean
    difficulty?: boolean
    topicMixJson?: boolean
    score?: boolean
    delta?: boolean
    reason?: boolean
    feedbackJson?: boolean
    createdAt?: boolean
    materi?: boolean | MateriDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studySession"]>

  export type StudySessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    materiId?: boolean
    videoUrl?: boolean
    videoTitle?: boolean
    platform?: boolean
    difficulty?: boolean
    topicMixJson?: boolean
    score?: boolean
    delta?: boolean
    reason?: boolean
    feedbackJson?: boolean
    createdAt?: boolean
    materi?: boolean | MateriDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studySession"]>

  export type StudySessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    materiId?: boolean
    videoUrl?: boolean
    videoTitle?: boolean
    platform?: boolean
    difficulty?: boolean
    topicMixJson?: boolean
    score?: boolean
    delta?: boolean
    reason?: boolean
    feedbackJson?: boolean
    createdAt?: boolean
    materi?: boolean | MateriDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studySession"]>

  export type StudySessionSelectScalar = {
    id?: boolean
    materiId?: boolean
    videoUrl?: boolean
    videoTitle?: boolean
    platform?: boolean
    difficulty?: boolean
    topicMixJson?: boolean
    score?: boolean
    delta?: boolean
    reason?: boolean
    feedbackJson?: boolean
    createdAt?: boolean
  }

  export type StudySessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "materiId" | "videoUrl" | "videoTitle" | "platform" | "difficulty" | "topicMixJson" | "score" | "delta" | "reason" | "feedbackJson" | "createdAt", ExtArgs["result"]["studySession"]>
  export type StudySessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materi?: boolean | MateriDefaultArgs<ExtArgs>
  }
  export type StudySessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materi?: boolean | MateriDefaultArgs<ExtArgs>
  }
  export type StudySessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materi?: boolean | MateriDefaultArgs<ExtArgs>
  }

  export type $StudySessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "StudySession"
    objects: {
      materi: Prisma.$MateriPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      materiId: string
      videoUrl: string
      videoTitle: string
      platform: string
      difficulty: string
      topicMixJson: string
      score: number
      delta: number
      reason: string
      feedbackJson: string
      createdAt: Date
    }, ExtArgs["result"]["studySession"]>
    composites: {}
  }

  type StudySessionGetPayload<S extends boolean | null | undefined | StudySessionDefaultArgs> = $Result.GetResult<Prisma.$StudySessionPayload, S>

  type StudySessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StudySessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StudySessionCountAggregateInputType | true
    }

  export interface StudySessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['StudySession'], meta: { name: 'StudySession' } }
    /**
     * Find zero or one StudySession that matches the filter.
     * @param {StudySessionFindUniqueArgs} args - Arguments to find a StudySession
     * @example
     * // Get one StudySession
     * const studySession = await prisma.studySession.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudySessionFindUniqueArgs>(args: SelectSubset<T, StudySessionFindUniqueArgs<ExtArgs>>): Prisma__StudySessionClient<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one StudySession that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StudySessionFindUniqueOrThrowArgs} args - Arguments to find a StudySession
     * @example
     * // Get one StudySession
     * const studySession = await prisma.studySession.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudySessionFindUniqueOrThrowArgs>(args: SelectSubset<T, StudySessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StudySessionClient<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StudySession that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudySessionFindFirstArgs} args - Arguments to find a StudySession
     * @example
     * // Get one StudySession
     * const studySession = await prisma.studySession.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudySessionFindFirstArgs>(args?: SelectSubset<T, StudySessionFindFirstArgs<ExtArgs>>): Prisma__StudySessionClient<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StudySession that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudySessionFindFirstOrThrowArgs} args - Arguments to find a StudySession
     * @example
     * // Get one StudySession
     * const studySession = await prisma.studySession.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudySessionFindFirstOrThrowArgs>(args?: SelectSubset<T, StudySessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__StudySessionClient<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more StudySessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudySessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StudySessions
     * const studySessions = await prisma.studySession.findMany()
     * 
     * // Get first 10 StudySessions
     * const studySessions = await prisma.studySession.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studySessionWithIdOnly = await prisma.studySession.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StudySessionFindManyArgs>(args?: SelectSubset<T, StudySessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a StudySession.
     * @param {StudySessionCreateArgs} args - Arguments to create a StudySession.
     * @example
     * // Create one StudySession
     * const StudySession = await prisma.studySession.create({
     *   data: {
     *     // ... data to create a StudySession
     *   }
     * })
     * 
     */
    create<T extends StudySessionCreateArgs>(args: SelectSubset<T, StudySessionCreateArgs<ExtArgs>>): Prisma__StudySessionClient<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many StudySessions.
     * @param {StudySessionCreateManyArgs} args - Arguments to create many StudySessions.
     * @example
     * // Create many StudySessions
     * const studySession = await prisma.studySession.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StudySessionCreateManyArgs>(args?: SelectSubset<T, StudySessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many StudySessions and returns the data saved in the database.
     * @param {StudySessionCreateManyAndReturnArgs} args - Arguments to create many StudySessions.
     * @example
     * // Create many StudySessions
     * const studySession = await prisma.studySession.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many StudySessions and only return the `id`
     * const studySessionWithIdOnly = await prisma.studySession.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StudySessionCreateManyAndReturnArgs>(args?: SelectSubset<T, StudySessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a StudySession.
     * @param {StudySessionDeleteArgs} args - Arguments to delete one StudySession.
     * @example
     * // Delete one StudySession
     * const StudySession = await prisma.studySession.delete({
     *   where: {
     *     // ... filter to delete one StudySession
     *   }
     * })
     * 
     */
    delete<T extends StudySessionDeleteArgs>(args: SelectSubset<T, StudySessionDeleteArgs<ExtArgs>>): Prisma__StudySessionClient<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one StudySession.
     * @param {StudySessionUpdateArgs} args - Arguments to update one StudySession.
     * @example
     * // Update one StudySession
     * const studySession = await prisma.studySession.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StudySessionUpdateArgs>(args: SelectSubset<T, StudySessionUpdateArgs<ExtArgs>>): Prisma__StudySessionClient<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more StudySessions.
     * @param {StudySessionDeleteManyArgs} args - Arguments to filter StudySessions to delete.
     * @example
     * // Delete a few StudySessions
     * const { count } = await prisma.studySession.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StudySessionDeleteManyArgs>(args?: SelectSubset<T, StudySessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StudySessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudySessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StudySessions
     * const studySession = await prisma.studySession.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StudySessionUpdateManyArgs>(args: SelectSubset<T, StudySessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StudySessions and returns the data updated in the database.
     * @param {StudySessionUpdateManyAndReturnArgs} args - Arguments to update many StudySessions.
     * @example
     * // Update many StudySessions
     * const studySession = await prisma.studySession.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more StudySessions and only return the `id`
     * const studySessionWithIdOnly = await prisma.studySession.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends StudySessionUpdateManyAndReturnArgs>(args: SelectSubset<T, StudySessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one StudySession.
     * @param {StudySessionUpsertArgs} args - Arguments to update or create a StudySession.
     * @example
     * // Update or create a StudySession
     * const studySession = await prisma.studySession.upsert({
     *   create: {
     *     // ... data to create a StudySession
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StudySession we want to update
     *   }
     * })
     */
    upsert<T extends StudySessionUpsertArgs>(args: SelectSubset<T, StudySessionUpsertArgs<ExtArgs>>): Prisma__StudySessionClient<$Result.GetResult<Prisma.$StudySessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of StudySessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudySessionCountArgs} args - Arguments to filter StudySessions to count.
     * @example
     * // Count the number of StudySessions
     * const count = await prisma.studySession.count({
     *   where: {
     *     // ... the filter for the StudySessions we want to count
     *   }
     * })
    **/
    count<T extends StudySessionCountArgs>(
      args?: Subset<T, StudySessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudySessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a StudySession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudySessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudySessionAggregateArgs>(args: Subset<T, StudySessionAggregateArgs>): Prisma.PrismaPromise<GetStudySessionAggregateType<T>>

    /**
     * Group by StudySession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudySessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StudySessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StudySessionGroupByArgs['orderBy'] }
        : { orderBy?: StudySessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StudySessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudySessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the StudySession model
   */
  readonly fields: StudySessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for StudySession.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StudySessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    materi<T extends MateriDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MateriDefaultArgs<ExtArgs>>): Prisma__MateriClient<$Result.GetResult<Prisma.$MateriPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the StudySession model
   */
  interface StudySessionFieldRefs {
    readonly id: FieldRef<"StudySession", 'String'>
    readonly materiId: FieldRef<"StudySession", 'String'>
    readonly videoUrl: FieldRef<"StudySession", 'String'>
    readonly videoTitle: FieldRef<"StudySession", 'String'>
    readonly platform: FieldRef<"StudySession", 'String'>
    readonly difficulty: FieldRef<"StudySession", 'String'>
    readonly topicMixJson: FieldRef<"StudySession", 'String'>
    readonly score: FieldRef<"StudySession", 'Int'>
    readonly delta: FieldRef<"StudySession", 'Float'>
    readonly reason: FieldRef<"StudySession", 'String'>
    readonly feedbackJson: FieldRef<"StudySession", 'String'>
    readonly createdAt: FieldRef<"StudySession", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * StudySession findUnique
   */
  export type StudySessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionInclude<ExtArgs> | null
    /**
     * Filter, which StudySession to fetch.
     */
    where: StudySessionWhereUniqueInput
  }

  /**
   * StudySession findUniqueOrThrow
   */
  export type StudySessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionInclude<ExtArgs> | null
    /**
     * Filter, which StudySession to fetch.
     */
    where: StudySessionWhereUniqueInput
  }

  /**
   * StudySession findFirst
   */
  export type StudySessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionInclude<ExtArgs> | null
    /**
     * Filter, which StudySession to fetch.
     */
    where?: StudySessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudySessions to fetch.
     */
    orderBy?: StudySessionOrderByWithRelationInput | StudySessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudySessions.
     */
    cursor?: StudySessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudySessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudySessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudySessions.
     */
    distinct?: StudySessionScalarFieldEnum | StudySessionScalarFieldEnum[]
  }

  /**
   * StudySession findFirstOrThrow
   */
  export type StudySessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionInclude<ExtArgs> | null
    /**
     * Filter, which StudySession to fetch.
     */
    where?: StudySessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudySessions to fetch.
     */
    orderBy?: StudySessionOrderByWithRelationInput | StudySessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudySessions.
     */
    cursor?: StudySessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudySessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudySessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudySessions.
     */
    distinct?: StudySessionScalarFieldEnum | StudySessionScalarFieldEnum[]
  }

  /**
   * StudySession findMany
   */
  export type StudySessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionInclude<ExtArgs> | null
    /**
     * Filter, which StudySessions to fetch.
     */
    where?: StudySessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudySessions to fetch.
     */
    orderBy?: StudySessionOrderByWithRelationInput | StudySessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing StudySessions.
     */
    cursor?: StudySessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudySessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudySessions.
     */
    skip?: number
    distinct?: StudySessionScalarFieldEnum | StudySessionScalarFieldEnum[]
  }

  /**
   * StudySession create
   */
  export type StudySessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionInclude<ExtArgs> | null
    /**
     * The data needed to create a StudySession.
     */
    data: XOR<StudySessionCreateInput, StudySessionUncheckedCreateInput>
  }

  /**
   * StudySession createMany
   */
  export type StudySessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many StudySessions.
     */
    data: StudySessionCreateManyInput | StudySessionCreateManyInput[]
  }

  /**
   * StudySession createManyAndReturn
   */
  export type StudySessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * The data used to create many StudySessions.
     */
    data: StudySessionCreateManyInput | StudySessionCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * StudySession update
   */
  export type StudySessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionInclude<ExtArgs> | null
    /**
     * The data needed to update a StudySession.
     */
    data: XOR<StudySessionUpdateInput, StudySessionUncheckedUpdateInput>
    /**
     * Choose, which StudySession to update.
     */
    where: StudySessionWhereUniqueInput
  }

  /**
   * StudySession updateMany
   */
  export type StudySessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update StudySessions.
     */
    data: XOR<StudySessionUpdateManyMutationInput, StudySessionUncheckedUpdateManyInput>
    /**
     * Filter which StudySessions to update
     */
    where?: StudySessionWhereInput
    /**
     * Limit how many StudySessions to update.
     */
    limit?: number
  }

  /**
   * StudySession updateManyAndReturn
   */
  export type StudySessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * The data used to update StudySessions.
     */
    data: XOR<StudySessionUpdateManyMutationInput, StudySessionUncheckedUpdateManyInput>
    /**
     * Filter which StudySessions to update
     */
    where?: StudySessionWhereInput
    /**
     * Limit how many StudySessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * StudySession upsert
   */
  export type StudySessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionInclude<ExtArgs> | null
    /**
     * The filter to search for the StudySession to update in case it exists.
     */
    where: StudySessionWhereUniqueInput
    /**
     * In case the StudySession found by the `where` argument doesn't exist, create a new StudySession with this data.
     */
    create: XOR<StudySessionCreateInput, StudySessionUncheckedCreateInput>
    /**
     * In case the StudySession was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StudySessionUpdateInput, StudySessionUncheckedUpdateInput>
  }

  /**
   * StudySession delete
   */
  export type StudySessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionInclude<ExtArgs> | null
    /**
     * Filter which StudySession to delete.
     */
    where: StudySessionWhereUniqueInput
  }

  /**
   * StudySession deleteMany
   */
  export type StudySessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudySessions to delete
     */
    where?: StudySessionWhereInput
    /**
     * Limit how many StudySessions to delete.
     */
    limit?: number
  }

  /**
   * StudySession without action
   */
  export type StudySessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudySession
     */
    select?: StudySessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StudySession
     */
    omit?: StudySessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudySessionInclude<ExtArgs> | null
  }


  /**
   * Model SocialAccount
   */

  export type AggregateSocialAccount = {
    _count: SocialAccountCountAggregateOutputType | null
    _avg: SocialAccountAvgAggregateOutputType | null
    _sum: SocialAccountSumAggregateOutputType | null
    _min: SocialAccountMinAggregateOutputType | null
    _max: SocialAccountMaxAggregateOutputType | null
  }

  export type SocialAccountAvgAggregateOutputType = {
    order: number | null
  }

  export type SocialAccountSumAggregateOutputType = {
    order: number | null
  }

  export type SocialAccountMinAggregateOutputType = {
    id: string | null
    platform: string | null
    label: string | null
    url: string | null
    order: number | null
  }

  export type SocialAccountMaxAggregateOutputType = {
    id: string | null
    platform: string | null
    label: string | null
    url: string | null
    order: number | null
  }

  export type SocialAccountCountAggregateOutputType = {
    id: number
    platform: number
    label: number
    url: number
    order: number
    _all: number
  }


  export type SocialAccountAvgAggregateInputType = {
    order?: true
  }

  export type SocialAccountSumAggregateInputType = {
    order?: true
  }

  export type SocialAccountMinAggregateInputType = {
    id?: true
    platform?: true
    label?: true
    url?: true
    order?: true
  }

  export type SocialAccountMaxAggregateInputType = {
    id?: true
    platform?: true
    label?: true
    url?: true
    order?: true
  }

  export type SocialAccountCountAggregateInputType = {
    id?: true
    platform?: true
    label?: true
    url?: true
    order?: true
    _all?: true
  }

  export type SocialAccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SocialAccount to aggregate.
     */
    where?: SocialAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SocialAccounts to fetch.
     */
    orderBy?: SocialAccountOrderByWithRelationInput | SocialAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SocialAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SocialAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SocialAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SocialAccounts
    **/
    _count?: true | SocialAccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SocialAccountAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SocialAccountSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SocialAccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SocialAccountMaxAggregateInputType
  }

  export type GetSocialAccountAggregateType<T extends SocialAccountAggregateArgs> = {
        [P in keyof T & keyof AggregateSocialAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSocialAccount[P]>
      : GetScalarType<T[P], AggregateSocialAccount[P]>
  }




  export type SocialAccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SocialAccountWhereInput
    orderBy?: SocialAccountOrderByWithAggregationInput | SocialAccountOrderByWithAggregationInput[]
    by: SocialAccountScalarFieldEnum[] | SocialAccountScalarFieldEnum
    having?: SocialAccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SocialAccountCountAggregateInputType | true
    _avg?: SocialAccountAvgAggregateInputType
    _sum?: SocialAccountSumAggregateInputType
    _min?: SocialAccountMinAggregateInputType
    _max?: SocialAccountMaxAggregateInputType
  }

  export type SocialAccountGroupByOutputType = {
    id: string
    platform: string
    label: string
    url: string
    order: number
    _count: SocialAccountCountAggregateOutputType | null
    _avg: SocialAccountAvgAggregateOutputType | null
    _sum: SocialAccountSumAggregateOutputType | null
    _min: SocialAccountMinAggregateOutputType | null
    _max: SocialAccountMaxAggregateOutputType | null
  }

  type GetSocialAccountGroupByPayload<T extends SocialAccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SocialAccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SocialAccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SocialAccountGroupByOutputType[P]>
            : GetScalarType<T[P], SocialAccountGroupByOutputType[P]>
        }
      >
    >


  export type SocialAccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    platform?: boolean
    label?: boolean
    url?: boolean
    order?: boolean
  }, ExtArgs["result"]["socialAccount"]>

  export type SocialAccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    platform?: boolean
    label?: boolean
    url?: boolean
    order?: boolean
  }, ExtArgs["result"]["socialAccount"]>

  export type SocialAccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    platform?: boolean
    label?: boolean
    url?: boolean
    order?: boolean
  }, ExtArgs["result"]["socialAccount"]>

  export type SocialAccountSelectScalar = {
    id?: boolean
    platform?: boolean
    label?: boolean
    url?: boolean
    order?: boolean
  }

  export type SocialAccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "platform" | "label" | "url" | "order", ExtArgs["result"]["socialAccount"]>

  export type $SocialAccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SocialAccount"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      platform: string
      label: string
      url: string
      order: number
    }, ExtArgs["result"]["socialAccount"]>
    composites: {}
  }

  type SocialAccountGetPayload<S extends boolean | null | undefined | SocialAccountDefaultArgs> = $Result.GetResult<Prisma.$SocialAccountPayload, S>

  type SocialAccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SocialAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SocialAccountCountAggregateInputType | true
    }

  export interface SocialAccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SocialAccount'], meta: { name: 'SocialAccount' } }
    /**
     * Find zero or one SocialAccount that matches the filter.
     * @param {SocialAccountFindUniqueArgs} args - Arguments to find a SocialAccount
     * @example
     * // Get one SocialAccount
     * const socialAccount = await prisma.socialAccount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SocialAccountFindUniqueArgs>(args: SelectSubset<T, SocialAccountFindUniqueArgs<ExtArgs>>): Prisma__SocialAccountClient<$Result.GetResult<Prisma.$SocialAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SocialAccount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SocialAccountFindUniqueOrThrowArgs} args - Arguments to find a SocialAccount
     * @example
     * // Get one SocialAccount
     * const socialAccount = await prisma.socialAccount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SocialAccountFindUniqueOrThrowArgs>(args: SelectSubset<T, SocialAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SocialAccountClient<$Result.GetResult<Prisma.$SocialAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SocialAccount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SocialAccountFindFirstArgs} args - Arguments to find a SocialAccount
     * @example
     * // Get one SocialAccount
     * const socialAccount = await prisma.socialAccount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SocialAccountFindFirstArgs>(args?: SelectSubset<T, SocialAccountFindFirstArgs<ExtArgs>>): Prisma__SocialAccountClient<$Result.GetResult<Prisma.$SocialAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SocialAccount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SocialAccountFindFirstOrThrowArgs} args - Arguments to find a SocialAccount
     * @example
     * // Get one SocialAccount
     * const socialAccount = await prisma.socialAccount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SocialAccountFindFirstOrThrowArgs>(args?: SelectSubset<T, SocialAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__SocialAccountClient<$Result.GetResult<Prisma.$SocialAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SocialAccounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SocialAccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SocialAccounts
     * const socialAccounts = await prisma.socialAccount.findMany()
     * 
     * // Get first 10 SocialAccounts
     * const socialAccounts = await prisma.socialAccount.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const socialAccountWithIdOnly = await prisma.socialAccount.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SocialAccountFindManyArgs>(args?: SelectSubset<T, SocialAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SocialAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SocialAccount.
     * @param {SocialAccountCreateArgs} args - Arguments to create a SocialAccount.
     * @example
     * // Create one SocialAccount
     * const SocialAccount = await prisma.socialAccount.create({
     *   data: {
     *     // ... data to create a SocialAccount
     *   }
     * })
     * 
     */
    create<T extends SocialAccountCreateArgs>(args: SelectSubset<T, SocialAccountCreateArgs<ExtArgs>>): Prisma__SocialAccountClient<$Result.GetResult<Prisma.$SocialAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SocialAccounts.
     * @param {SocialAccountCreateManyArgs} args - Arguments to create many SocialAccounts.
     * @example
     * // Create many SocialAccounts
     * const socialAccount = await prisma.socialAccount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SocialAccountCreateManyArgs>(args?: SelectSubset<T, SocialAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SocialAccounts and returns the data saved in the database.
     * @param {SocialAccountCreateManyAndReturnArgs} args - Arguments to create many SocialAccounts.
     * @example
     * // Create many SocialAccounts
     * const socialAccount = await prisma.socialAccount.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SocialAccounts and only return the `id`
     * const socialAccountWithIdOnly = await prisma.socialAccount.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SocialAccountCreateManyAndReturnArgs>(args?: SelectSubset<T, SocialAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SocialAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SocialAccount.
     * @param {SocialAccountDeleteArgs} args - Arguments to delete one SocialAccount.
     * @example
     * // Delete one SocialAccount
     * const SocialAccount = await prisma.socialAccount.delete({
     *   where: {
     *     // ... filter to delete one SocialAccount
     *   }
     * })
     * 
     */
    delete<T extends SocialAccountDeleteArgs>(args: SelectSubset<T, SocialAccountDeleteArgs<ExtArgs>>): Prisma__SocialAccountClient<$Result.GetResult<Prisma.$SocialAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SocialAccount.
     * @param {SocialAccountUpdateArgs} args - Arguments to update one SocialAccount.
     * @example
     * // Update one SocialAccount
     * const socialAccount = await prisma.socialAccount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SocialAccountUpdateArgs>(args: SelectSubset<T, SocialAccountUpdateArgs<ExtArgs>>): Prisma__SocialAccountClient<$Result.GetResult<Prisma.$SocialAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SocialAccounts.
     * @param {SocialAccountDeleteManyArgs} args - Arguments to filter SocialAccounts to delete.
     * @example
     * // Delete a few SocialAccounts
     * const { count } = await prisma.socialAccount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SocialAccountDeleteManyArgs>(args?: SelectSubset<T, SocialAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SocialAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SocialAccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SocialAccounts
     * const socialAccount = await prisma.socialAccount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SocialAccountUpdateManyArgs>(args: SelectSubset<T, SocialAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SocialAccounts and returns the data updated in the database.
     * @param {SocialAccountUpdateManyAndReturnArgs} args - Arguments to update many SocialAccounts.
     * @example
     * // Update many SocialAccounts
     * const socialAccount = await prisma.socialAccount.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SocialAccounts and only return the `id`
     * const socialAccountWithIdOnly = await prisma.socialAccount.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SocialAccountUpdateManyAndReturnArgs>(args: SelectSubset<T, SocialAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SocialAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SocialAccount.
     * @param {SocialAccountUpsertArgs} args - Arguments to update or create a SocialAccount.
     * @example
     * // Update or create a SocialAccount
     * const socialAccount = await prisma.socialAccount.upsert({
     *   create: {
     *     // ... data to create a SocialAccount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SocialAccount we want to update
     *   }
     * })
     */
    upsert<T extends SocialAccountUpsertArgs>(args: SelectSubset<T, SocialAccountUpsertArgs<ExtArgs>>): Prisma__SocialAccountClient<$Result.GetResult<Prisma.$SocialAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SocialAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SocialAccountCountArgs} args - Arguments to filter SocialAccounts to count.
     * @example
     * // Count the number of SocialAccounts
     * const count = await prisma.socialAccount.count({
     *   where: {
     *     // ... the filter for the SocialAccounts we want to count
     *   }
     * })
    **/
    count<T extends SocialAccountCountArgs>(
      args?: Subset<T, SocialAccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SocialAccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SocialAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SocialAccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SocialAccountAggregateArgs>(args: Subset<T, SocialAccountAggregateArgs>): Prisma.PrismaPromise<GetSocialAccountAggregateType<T>>

    /**
     * Group by SocialAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SocialAccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SocialAccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SocialAccountGroupByArgs['orderBy'] }
        : { orderBy?: SocialAccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SocialAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSocialAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SocialAccount model
   */
  readonly fields: SocialAccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SocialAccount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SocialAccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SocialAccount model
   */
  interface SocialAccountFieldRefs {
    readonly id: FieldRef<"SocialAccount", 'String'>
    readonly platform: FieldRef<"SocialAccount", 'String'>
    readonly label: FieldRef<"SocialAccount", 'String'>
    readonly url: FieldRef<"SocialAccount", 'String'>
    readonly order: FieldRef<"SocialAccount", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * SocialAccount findUnique
   */
  export type SocialAccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
    /**
     * Filter, which SocialAccount to fetch.
     */
    where: SocialAccountWhereUniqueInput
  }

  /**
   * SocialAccount findUniqueOrThrow
   */
  export type SocialAccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
    /**
     * Filter, which SocialAccount to fetch.
     */
    where: SocialAccountWhereUniqueInput
  }

  /**
   * SocialAccount findFirst
   */
  export type SocialAccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
    /**
     * Filter, which SocialAccount to fetch.
     */
    where?: SocialAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SocialAccounts to fetch.
     */
    orderBy?: SocialAccountOrderByWithRelationInput | SocialAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SocialAccounts.
     */
    cursor?: SocialAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SocialAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SocialAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SocialAccounts.
     */
    distinct?: SocialAccountScalarFieldEnum | SocialAccountScalarFieldEnum[]
  }

  /**
   * SocialAccount findFirstOrThrow
   */
  export type SocialAccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
    /**
     * Filter, which SocialAccount to fetch.
     */
    where?: SocialAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SocialAccounts to fetch.
     */
    orderBy?: SocialAccountOrderByWithRelationInput | SocialAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SocialAccounts.
     */
    cursor?: SocialAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SocialAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SocialAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SocialAccounts.
     */
    distinct?: SocialAccountScalarFieldEnum | SocialAccountScalarFieldEnum[]
  }

  /**
   * SocialAccount findMany
   */
  export type SocialAccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
    /**
     * Filter, which SocialAccounts to fetch.
     */
    where?: SocialAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SocialAccounts to fetch.
     */
    orderBy?: SocialAccountOrderByWithRelationInput | SocialAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SocialAccounts.
     */
    cursor?: SocialAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SocialAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SocialAccounts.
     */
    skip?: number
    distinct?: SocialAccountScalarFieldEnum | SocialAccountScalarFieldEnum[]
  }

  /**
   * SocialAccount create
   */
  export type SocialAccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
    /**
     * The data needed to create a SocialAccount.
     */
    data: XOR<SocialAccountCreateInput, SocialAccountUncheckedCreateInput>
  }

  /**
   * SocialAccount createMany
   */
  export type SocialAccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SocialAccounts.
     */
    data: SocialAccountCreateManyInput | SocialAccountCreateManyInput[]
  }

  /**
   * SocialAccount createManyAndReturn
   */
  export type SocialAccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
    /**
     * The data used to create many SocialAccounts.
     */
    data: SocialAccountCreateManyInput | SocialAccountCreateManyInput[]
  }

  /**
   * SocialAccount update
   */
  export type SocialAccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
    /**
     * The data needed to update a SocialAccount.
     */
    data: XOR<SocialAccountUpdateInput, SocialAccountUncheckedUpdateInput>
    /**
     * Choose, which SocialAccount to update.
     */
    where: SocialAccountWhereUniqueInput
  }

  /**
   * SocialAccount updateMany
   */
  export type SocialAccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SocialAccounts.
     */
    data: XOR<SocialAccountUpdateManyMutationInput, SocialAccountUncheckedUpdateManyInput>
    /**
     * Filter which SocialAccounts to update
     */
    where?: SocialAccountWhereInput
    /**
     * Limit how many SocialAccounts to update.
     */
    limit?: number
  }

  /**
   * SocialAccount updateManyAndReturn
   */
  export type SocialAccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
    /**
     * The data used to update SocialAccounts.
     */
    data: XOR<SocialAccountUpdateManyMutationInput, SocialAccountUncheckedUpdateManyInput>
    /**
     * Filter which SocialAccounts to update
     */
    where?: SocialAccountWhereInput
    /**
     * Limit how many SocialAccounts to update.
     */
    limit?: number
  }

  /**
   * SocialAccount upsert
   */
  export type SocialAccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
    /**
     * The filter to search for the SocialAccount to update in case it exists.
     */
    where: SocialAccountWhereUniqueInput
    /**
     * In case the SocialAccount found by the `where` argument doesn't exist, create a new SocialAccount with this data.
     */
    create: XOR<SocialAccountCreateInput, SocialAccountUncheckedCreateInput>
    /**
     * In case the SocialAccount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SocialAccountUpdateInput, SocialAccountUncheckedUpdateInput>
  }

  /**
   * SocialAccount delete
   */
  export type SocialAccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
    /**
     * Filter which SocialAccount to delete.
     */
    where: SocialAccountWhereUniqueInput
  }

  /**
   * SocialAccount deleteMany
   */
  export type SocialAccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SocialAccounts to delete
     */
    where?: SocialAccountWhereInput
    /**
     * Limit how many SocialAccounts to delete.
     */
    limit?: number
  }

  /**
   * SocialAccount without action
   */
  export type SocialAccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialAccount
     */
    select?: SocialAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SocialAccount
     */
    omit?: SocialAccountOmit<ExtArgs> | null
  }


  /**
   * Model ExperienceItem
   */

  export type AggregateExperienceItem = {
    _count: ExperienceItemCountAggregateOutputType | null
    _avg: ExperienceItemAvgAggregateOutputType | null
    _sum: ExperienceItemSumAggregateOutputType | null
    _min: ExperienceItemMinAggregateOutputType | null
    _max: ExperienceItemMaxAggregateOutputType | null
  }

  export type ExperienceItemAvgAggregateOutputType = {
    order: number | null
  }

  export type ExperienceItemSumAggregateOutputType = {
    order: number | null
  }

  export type ExperienceItemMinAggregateOutputType = {
    id: string | null
    role: string | null
    company: string | null
    type: string | null
    start: string | null
    end: string | null
    description: string | null
    order: number | null
  }

  export type ExperienceItemMaxAggregateOutputType = {
    id: string | null
    role: string | null
    company: string | null
    type: string | null
    start: string | null
    end: string | null
    description: string | null
    order: number | null
  }

  export type ExperienceItemCountAggregateOutputType = {
    id: number
    role: number
    company: number
    type: number
    start: number
    end: number
    description: number
    order: number
    _all: number
  }


  export type ExperienceItemAvgAggregateInputType = {
    order?: true
  }

  export type ExperienceItemSumAggregateInputType = {
    order?: true
  }

  export type ExperienceItemMinAggregateInputType = {
    id?: true
    role?: true
    company?: true
    type?: true
    start?: true
    end?: true
    description?: true
    order?: true
  }

  export type ExperienceItemMaxAggregateInputType = {
    id?: true
    role?: true
    company?: true
    type?: true
    start?: true
    end?: true
    description?: true
    order?: true
  }

  export type ExperienceItemCountAggregateInputType = {
    id?: true
    role?: true
    company?: true
    type?: true
    start?: true
    end?: true
    description?: true
    order?: true
    _all?: true
  }

  export type ExperienceItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExperienceItem to aggregate.
     */
    where?: ExperienceItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExperienceItems to fetch.
     */
    orderBy?: ExperienceItemOrderByWithRelationInput | ExperienceItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExperienceItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExperienceItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExperienceItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExperienceItems
    **/
    _count?: true | ExperienceItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExperienceItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExperienceItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExperienceItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExperienceItemMaxAggregateInputType
  }

  export type GetExperienceItemAggregateType<T extends ExperienceItemAggregateArgs> = {
        [P in keyof T & keyof AggregateExperienceItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExperienceItem[P]>
      : GetScalarType<T[P], AggregateExperienceItem[P]>
  }




  export type ExperienceItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExperienceItemWhereInput
    orderBy?: ExperienceItemOrderByWithAggregationInput | ExperienceItemOrderByWithAggregationInput[]
    by: ExperienceItemScalarFieldEnum[] | ExperienceItemScalarFieldEnum
    having?: ExperienceItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExperienceItemCountAggregateInputType | true
    _avg?: ExperienceItemAvgAggregateInputType
    _sum?: ExperienceItemSumAggregateInputType
    _min?: ExperienceItemMinAggregateInputType
    _max?: ExperienceItemMaxAggregateInputType
  }

  export type ExperienceItemGroupByOutputType = {
    id: string
    role: string
    company: string
    type: string
    start: string
    end: string | null
    description: string
    order: number
    _count: ExperienceItemCountAggregateOutputType | null
    _avg: ExperienceItemAvgAggregateOutputType | null
    _sum: ExperienceItemSumAggregateOutputType | null
    _min: ExperienceItemMinAggregateOutputType | null
    _max: ExperienceItemMaxAggregateOutputType | null
  }

  type GetExperienceItemGroupByPayload<T extends ExperienceItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExperienceItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExperienceItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExperienceItemGroupByOutputType[P]>
            : GetScalarType<T[P], ExperienceItemGroupByOutputType[P]>
        }
      >
    >


  export type ExperienceItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    role?: boolean
    company?: boolean
    type?: boolean
    start?: boolean
    end?: boolean
    description?: boolean
    order?: boolean
  }, ExtArgs["result"]["experienceItem"]>

  export type ExperienceItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    role?: boolean
    company?: boolean
    type?: boolean
    start?: boolean
    end?: boolean
    description?: boolean
    order?: boolean
  }, ExtArgs["result"]["experienceItem"]>

  export type ExperienceItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    role?: boolean
    company?: boolean
    type?: boolean
    start?: boolean
    end?: boolean
    description?: boolean
    order?: boolean
  }, ExtArgs["result"]["experienceItem"]>

  export type ExperienceItemSelectScalar = {
    id?: boolean
    role?: boolean
    company?: boolean
    type?: boolean
    start?: boolean
    end?: boolean
    description?: boolean
    order?: boolean
  }

  export type ExperienceItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "role" | "company" | "type" | "start" | "end" | "description" | "order", ExtArgs["result"]["experienceItem"]>

  export type $ExperienceItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExperienceItem"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      role: string
      company: string
      type: string
      start: string
      end: string | null
      description: string
      order: number
    }, ExtArgs["result"]["experienceItem"]>
    composites: {}
  }

  type ExperienceItemGetPayload<S extends boolean | null | undefined | ExperienceItemDefaultArgs> = $Result.GetResult<Prisma.$ExperienceItemPayload, S>

  type ExperienceItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExperienceItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExperienceItemCountAggregateInputType | true
    }

  export interface ExperienceItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExperienceItem'], meta: { name: 'ExperienceItem' } }
    /**
     * Find zero or one ExperienceItem that matches the filter.
     * @param {ExperienceItemFindUniqueArgs} args - Arguments to find a ExperienceItem
     * @example
     * // Get one ExperienceItem
     * const experienceItem = await prisma.experienceItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExperienceItemFindUniqueArgs>(args: SelectSubset<T, ExperienceItemFindUniqueArgs<ExtArgs>>): Prisma__ExperienceItemClient<$Result.GetResult<Prisma.$ExperienceItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ExperienceItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExperienceItemFindUniqueOrThrowArgs} args - Arguments to find a ExperienceItem
     * @example
     * // Get one ExperienceItem
     * const experienceItem = await prisma.experienceItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExperienceItemFindUniqueOrThrowArgs>(args: SelectSubset<T, ExperienceItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExperienceItemClient<$Result.GetResult<Prisma.$ExperienceItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExperienceItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceItemFindFirstArgs} args - Arguments to find a ExperienceItem
     * @example
     * // Get one ExperienceItem
     * const experienceItem = await prisma.experienceItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExperienceItemFindFirstArgs>(args?: SelectSubset<T, ExperienceItemFindFirstArgs<ExtArgs>>): Prisma__ExperienceItemClient<$Result.GetResult<Prisma.$ExperienceItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExperienceItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceItemFindFirstOrThrowArgs} args - Arguments to find a ExperienceItem
     * @example
     * // Get one ExperienceItem
     * const experienceItem = await prisma.experienceItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExperienceItemFindFirstOrThrowArgs>(args?: SelectSubset<T, ExperienceItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExperienceItemClient<$Result.GetResult<Prisma.$ExperienceItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ExperienceItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExperienceItems
     * const experienceItems = await prisma.experienceItem.findMany()
     * 
     * // Get first 10 ExperienceItems
     * const experienceItems = await prisma.experienceItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const experienceItemWithIdOnly = await prisma.experienceItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExperienceItemFindManyArgs>(args?: SelectSubset<T, ExperienceItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExperienceItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ExperienceItem.
     * @param {ExperienceItemCreateArgs} args - Arguments to create a ExperienceItem.
     * @example
     * // Create one ExperienceItem
     * const ExperienceItem = await prisma.experienceItem.create({
     *   data: {
     *     // ... data to create a ExperienceItem
     *   }
     * })
     * 
     */
    create<T extends ExperienceItemCreateArgs>(args: SelectSubset<T, ExperienceItemCreateArgs<ExtArgs>>): Prisma__ExperienceItemClient<$Result.GetResult<Prisma.$ExperienceItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ExperienceItems.
     * @param {ExperienceItemCreateManyArgs} args - Arguments to create many ExperienceItems.
     * @example
     * // Create many ExperienceItems
     * const experienceItem = await prisma.experienceItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExperienceItemCreateManyArgs>(args?: SelectSubset<T, ExperienceItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExperienceItems and returns the data saved in the database.
     * @param {ExperienceItemCreateManyAndReturnArgs} args - Arguments to create many ExperienceItems.
     * @example
     * // Create many ExperienceItems
     * const experienceItem = await prisma.experienceItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExperienceItems and only return the `id`
     * const experienceItemWithIdOnly = await prisma.experienceItem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExperienceItemCreateManyAndReturnArgs>(args?: SelectSubset<T, ExperienceItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExperienceItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ExperienceItem.
     * @param {ExperienceItemDeleteArgs} args - Arguments to delete one ExperienceItem.
     * @example
     * // Delete one ExperienceItem
     * const ExperienceItem = await prisma.experienceItem.delete({
     *   where: {
     *     // ... filter to delete one ExperienceItem
     *   }
     * })
     * 
     */
    delete<T extends ExperienceItemDeleteArgs>(args: SelectSubset<T, ExperienceItemDeleteArgs<ExtArgs>>): Prisma__ExperienceItemClient<$Result.GetResult<Prisma.$ExperienceItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ExperienceItem.
     * @param {ExperienceItemUpdateArgs} args - Arguments to update one ExperienceItem.
     * @example
     * // Update one ExperienceItem
     * const experienceItem = await prisma.experienceItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExperienceItemUpdateArgs>(args: SelectSubset<T, ExperienceItemUpdateArgs<ExtArgs>>): Prisma__ExperienceItemClient<$Result.GetResult<Prisma.$ExperienceItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ExperienceItems.
     * @param {ExperienceItemDeleteManyArgs} args - Arguments to filter ExperienceItems to delete.
     * @example
     * // Delete a few ExperienceItems
     * const { count } = await prisma.experienceItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExperienceItemDeleteManyArgs>(args?: SelectSubset<T, ExperienceItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExperienceItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExperienceItems
     * const experienceItem = await prisma.experienceItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExperienceItemUpdateManyArgs>(args: SelectSubset<T, ExperienceItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExperienceItems and returns the data updated in the database.
     * @param {ExperienceItemUpdateManyAndReturnArgs} args - Arguments to update many ExperienceItems.
     * @example
     * // Update many ExperienceItems
     * const experienceItem = await prisma.experienceItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExperienceItems and only return the `id`
     * const experienceItemWithIdOnly = await prisma.experienceItem.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExperienceItemUpdateManyAndReturnArgs>(args: SelectSubset<T, ExperienceItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExperienceItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ExperienceItem.
     * @param {ExperienceItemUpsertArgs} args - Arguments to update or create a ExperienceItem.
     * @example
     * // Update or create a ExperienceItem
     * const experienceItem = await prisma.experienceItem.upsert({
     *   create: {
     *     // ... data to create a ExperienceItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExperienceItem we want to update
     *   }
     * })
     */
    upsert<T extends ExperienceItemUpsertArgs>(args: SelectSubset<T, ExperienceItemUpsertArgs<ExtArgs>>): Prisma__ExperienceItemClient<$Result.GetResult<Prisma.$ExperienceItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ExperienceItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceItemCountArgs} args - Arguments to filter ExperienceItems to count.
     * @example
     * // Count the number of ExperienceItems
     * const count = await prisma.experienceItem.count({
     *   where: {
     *     // ... the filter for the ExperienceItems we want to count
     *   }
     * })
    **/
    count<T extends ExperienceItemCountArgs>(
      args?: Subset<T, ExperienceItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExperienceItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExperienceItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExperienceItemAggregateArgs>(args: Subset<T, ExperienceItemAggregateArgs>): Prisma.PrismaPromise<GetExperienceItemAggregateType<T>>

    /**
     * Group by ExperienceItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExperienceItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExperienceItemGroupByArgs['orderBy'] }
        : { orderBy?: ExperienceItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExperienceItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExperienceItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExperienceItem model
   */
  readonly fields: ExperienceItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExperienceItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExperienceItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExperienceItem model
   */
  interface ExperienceItemFieldRefs {
    readonly id: FieldRef<"ExperienceItem", 'String'>
    readonly role: FieldRef<"ExperienceItem", 'String'>
    readonly company: FieldRef<"ExperienceItem", 'String'>
    readonly type: FieldRef<"ExperienceItem", 'String'>
    readonly start: FieldRef<"ExperienceItem", 'String'>
    readonly end: FieldRef<"ExperienceItem", 'String'>
    readonly description: FieldRef<"ExperienceItem", 'String'>
    readonly order: FieldRef<"ExperienceItem", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ExperienceItem findUnique
   */
  export type ExperienceItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
    /**
     * Filter, which ExperienceItem to fetch.
     */
    where: ExperienceItemWhereUniqueInput
  }

  /**
   * ExperienceItem findUniqueOrThrow
   */
  export type ExperienceItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
    /**
     * Filter, which ExperienceItem to fetch.
     */
    where: ExperienceItemWhereUniqueInput
  }

  /**
   * ExperienceItem findFirst
   */
  export type ExperienceItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
    /**
     * Filter, which ExperienceItem to fetch.
     */
    where?: ExperienceItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExperienceItems to fetch.
     */
    orderBy?: ExperienceItemOrderByWithRelationInput | ExperienceItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExperienceItems.
     */
    cursor?: ExperienceItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExperienceItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExperienceItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExperienceItems.
     */
    distinct?: ExperienceItemScalarFieldEnum | ExperienceItemScalarFieldEnum[]
  }

  /**
   * ExperienceItem findFirstOrThrow
   */
  export type ExperienceItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
    /**
     * Filter, which ExperienceItem to fetch.
     */
    where?: ExperienceItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExperienceItems to fetch.
     */
    orderBy?: ExperienceItemOrderByWithRelationInput | ExperienceItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExperienceItems.
     */
    cursor?: ExperienceItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExperienceItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExperienceItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExperienceItems.
     */
    distinct?: ExperienceItemScalarFieldEnum | ExperienceItemScalarFieldEnum[]
  }

  /**
   * ExperienceItem findMany
   */
  export type ExperienceItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
    /**
     * Filter, which ExperienceItems to fetch.
     */
    where?: ExperienceItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExperienceItems to fetch.
     */
    orderBy?: ExperienceItemOrderByWithRelationInput | ExperienceItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExperienceItems.
     */
    cursor?: ExperienceItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExperienceItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExperienceItems.
     */
    skip?: number
    distinct?: ExperienceItemScalarFieldEnum | ExperienceItemScalarFieldEnum[]
  }

  /**
   * ExperienceItem create
   */
  export type ExperienceItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
    /**
     * The data needed to create a ExperienceItem.
     */
    data: XOR<ExperienceItemCreateInput, ExperienceItemUncheckedCreateInput>
  }

  /**
   * ExperienceItem createMany
   */
  export type ExperienceItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExperienceItems.
     */
    data: ExperienceItemCreateManyInput | ExperienceItemCreateManyInput[]
  }

  /**
   * ExperienceItem createManyAndReturn
   */
  export type ExperienceItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
    /**
     * The data used to create many ExperienceItems.
     */
    data: ExperienceItemCreateManyInput | ExperienceItemCreateManyInput[]
  }

  /**
   * ExperienceItem update
   */
  export type ExperienceItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
    /**
     * The data needed to update a ExperienceItem.
     */
    data: XOR<ExperienceItemUpdateInput, ExperienceItemUncheckedUpdateInput>
    /**
     * Choose, which ExperienceItem to update.
     */
    where: ExperienceItemWhereUniqueInput
  }

  /**
   * ExperienceItem updateMany
   */
  export type ExperienceItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExperienceItems.
     */
    data: XOR<ExperienceItemUpdateManyMutationInput, ExperienceItemUncheckedUpdateManyInput>
    /**
     * Filter which ExperienceItems to update
     */
    where?: ExperienceItemWhereInput
    /**
     * Limit how many ExperienceItems to update.
     */
    limit?: number
  }

  /**
   * ExperienceItem updateManyAndReturn
   */
  export type ExperienceItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
    /**
     * The data used to update ExperienceItems.
     */
    data: XOR<ExperienceItemUpdateManyMutationInput, ExperienceItemUncheckedUpdateManyInput>
    /**
     * Filter which ExperienceItems to update
     */
    where?: ExperienceItemWhereInput
    /**
     * Limit how many ExperienceItems to update.
     */
    limit?: number
  }

  /**
   * ExperienceItem upsert
   */
  export type ExperienceItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
    /**
     * The filter to search for the ExperienceItem to update in case it exists.
     */
    where: ExperienceItemWhereUniqueInput
    /**
     * In case the ExperienceItem found by the `where` argument doesn't exist, create a new ExperienceItem with this data.
     */
    create: XOR<ExperienceItemCreateInput, ExperienceItemUncheckedCreateInput>
    /**
     * In case the ExperienceItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExperienceItemUpdateInput, ExperienceItemUncheckedUpdateInput>
  }

  /**
   * ExperienceItem delete
   */
  export type ExperienceItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
    /**
     * Filter which ExperienceItem to delete.
     */
    where: ExperienceItemWhereUniqueInput
  }

  /**
   * ExperienceItem deleteMany
   */
  export type ExperienceItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExperienceItems to delete
     */
    where?: ExperienceItemWhereInput
    /**
     * Limit how many ExperienceItems to delete.
     */
    limit?: number
  }

  /**
   * ExperienceItem without action
   */
  export type ExperienceItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExperienceItem
     */
    select?: ExperienceItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExperienceItem
     */
    omit?: ExperienceItemOmit<ExtArgs> | null
  }


  /**
   * Model DiscoveryItem
   */

  export type AggregateDiscoveryItem = {
    _count: DiscoveryItemCountAggregateOutputType | null
    _min: DiscoveryItemMinAggregateOutputType | null
    _max: DiscoveryItemMaxAggregateOutputType | null
  }

  export type DiscoveryItemMinAggregateOutputType = {
    id: string | null
    kind: string | null
    title: string | null
    url: string | null
    platform: string | null
    materiTag: string | null
    metaJson: string | null
    scheduledLabel: string | null
    createdAt: Date | null
  }

  export type DiscoveryItemMaxAggregateOutputType = {
    id: string | null
    kind: string | null
    title: string | null
    url: string | null
    platform: string | null
    materiTag: string | null
    metaJson: string | null
    scheduledLabel: string | null
    createdAt: Date | null
  }

  export type DiscoveryItemCountAggregateOutputType = {
    id: number
    kind: number
    title: number
    url: number
    platform: number
    materiTag: number
    metaJson: number
    scheduledLabel: number
    createdAt: number
    _all: number
  }


  export type DiscoveryItemMinAggregateInputType = {
    id?: true
    kind?: true
    title?: true
    url?: true
    platform?: true
    materiTag?: true
    metaJson?: true
    scheduledLabel?: true
    createdAt?: true
  }

  export type DiscoveryItemMaxAggregateInputType = {
    id?: true
    kind?: true
    title?: true
    url?: true
    platform?: true
    materiTag?: true
    metaJson?: true
    scheduledLabel?: true
    createdAt?: true
  }

  export type DiscoveryItemCountAggregateInputType = {
    id?: true
    kind?: true
    title?: true
    url?: true
    platform?: true
    materiTag?: true
    metaJson?: true
    scheduledLabel?: true
    createdAt?: true
    _all?: true
  }

  export type DiscoveryItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DiscoveryItem to aggregate.
     */
    where?: DiscoveryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveryItems to fetch.
     */
    orderBy?: DiscoveryItemOrderByWithRelationInput | DiscoveryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DiscoveryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveryItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DiscoveryItems
    **/
    _count?: true | DiscoveryItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DiscoveryItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DiscoveryItemMaxAggregateInputType
  }

  export type GetDiscoveryItemAggregateType<T extends DiscoveryItemAggregateArgs> = {
        [P in keyof T & keyof AggregateDiscoveryItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDiscoveryItem[P]>
      : GetScalarType<T[P], AggregateDiscoveryItem[P]>
  }




  export type DiscoveryItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DiscoveryItemWhereInput
    orderBy?: DiscoveryItemOrderByWithAggregationInput | DiscoveryItemOrderByWithAggregationInput[]
    by: DiscoveryItemScalarFieldEnum[] | DiscoveryItemScalarFieldEnum
    having?: DiscoveryItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DiscoveryItemCountAggregateInputType | true
    _min?: DiscoveryItemMinAggregateInputType
    _max?: DiscoveryItemMaxAggregateInputType
  }

  export type DiscoveryItemGroupByOutputType = {
    id: string
    kind: string
    title: string
    url: string
    platform: string
    materiTag: string
    metaJson: string
    scheduledLabel: string
    createdAt: Date
    _count: DiscoveryItemCountAggregateOutputType | null
    _min: DiscoveryItemMinAggregateOutputType | null
    _max: DiscoveryItemMaxAggregateOutputType | null
  }

  type GetDiscoveryItemGroupByPayload<T extends DiscoveryItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DiscoveryItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DiscoveryItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DiscoveryItemGroupByOutputType[P]>
            : GetScalarType<T[P], DiscoveryItemGroupByOutputType[P]>
        }
      >
    >


  export type DiscoveryItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kind?: boolean
    title?: boolean
    url?: boolean
    platform?: boolean
    materiTag?: boolean
    metaJson?: boolean
    scheduledLabel?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["discoveryItem"]>

  export type DiscoveryItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kind?: boolean
    title?: boolean
    url?: boolean
    platform?: boolean
    materiTag?: boolean
    metaJson?: boolean
    scheduledLabel?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["discoveryItem"]>

  export type DiscoveryItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kind?: boolean
    title?: boolean
    url?: boolean
    platform?: boolean
    materiTag?: boolean
    metaJson?: boolean
    scheduledLabel?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["discoveryItem"]>

  export type DiscoveryItemSelectScalar = {
    id?: boolean
    kind?: boolean
    title?: boolean
    url?: boolean
    platform?: boolean
    materiTag?: boolean
    metaJson?: boolean
    scheduledLabel?: boolean
    createdAt?: boolean
  }

  export type DiscoveryItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "kind" | "title" | "url" | "platform" | "materiTag" | "metaJson" | "scheduledLabel" | "createdAt", ExtArgs["result"]["discoveryItem"]>

  export type $DiscoveryItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DiscoveryItem"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      kind: string
      title: string
      url: string
      platform: string
      materiTag: string
      metaJson: string
      scheduledLabel: string
      createdAt: Date
    }, ExtArgs["result"]["discoveryItem"]>
    composites: {}
  }

  type DiscoveryItemGetPayload<S extends boolean | null | undefined | DiscoveryItemDefaultArgs> = $Result.GetResult<Prisma.$DiscoveryItemPayload, S>

  type DiscoveryItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DiscoveryItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DiscoveryItemCountAggregateInputType | true
    }

  export interface DiscoveryItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DiscoveryItem'], meta: { name: 'DiscoveryItem' } }
    /**
     * Find zero or one DiscoveryItem that matches the filter.
     * @param {DiscoveryItemFindUniqueArgs} args - Arguments to find a DiscoveryItem
     * @example
     * // Get one DiscoveryItem
     * const discoveryItem = await prisma.discoveryItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DiscoveryItemFindUniqueArgs>(args: SelectSubset<T, DiscoveryItemFindUniqueArgs<ExtArgs>>): Prisma__DiscoveryItemClient<$Result.GetResult<Prisma.$DiscoveryItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DiscoveryItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DiscoveryItemFindUniqueOrThrowArgs} args - Arguments to find a DiscoveryItem
     * @example
     * // Get one DiscoveryItem
     * const discoveryItem = await prisma.discoveryItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DiscoveryItemFindUniqueOrThrowArgs>(args: SelectSubset<T, DiscoveryItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DiscoveryItemClient<$Result.GetResult<Prisma.$DiscoveryItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DiscoveryItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryItemFindFirstArgs} args - Arguments to find a DiscoveryItem
     * @example
     * // Get one DiscoveryItem
     * const discoveryItem = await prisma.discoveryItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DiscoveryItemFindFirstArgs>(args?: SelectSubset<T, DiscoveryItemFindFirstArgs<ExtArgs>>): Prisma__DiscoveryItemClient<$Result.GetResult<Prisma.$DiscoveryItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DiscoveryItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryItemFindFirstOrThrowArgs} args - Arguments to find a DiscoveryItem
     * @example
     * // Get one DiscoveryItem
     * const discoveryItem = await prisma.discoveryItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DiscoveryItemFindFirstOrThrowArgs>(args?: SelectSubset<T, DiscoveryItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__DiscoveryItemClient<$Result.GetResult<Prisma.$DiscoveryItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DiscoveryItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DiscoveryItems
     * const discoveryItems = await prisma.discoveryItem.findMany()
     * 
     * // Get first 10 DiscoveryItems
     * const discoveryItems = await prisma.discoveryItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const discoveryItemWithIdOnly = await prisma.discoveryItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DiscoveryItemFindManyArgs>(args?: SelectSubset<T, DiscoveryItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveryItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DiscoveryItem.
     * @param {DiscoveryItemCreateArgs} args - Arguments to create a DiscoveryItem.
     * @example
     * // Create one DiscoveryItem
     * const DiscoveryItem = await prisma.discoveryItem.create({
     *   data: {
     *     // ... data to create a DiscoveryItem
     *   }
     * })
     * 
     */
    create<T extends DiscoveryItemCreateArgs>(args: SelectSubset<T, DiscoveryItemCreateArgs<ExtArgs>>): Prisma__DiscoveryItemClient<$Result.GetResult<Prisma.$DiscoveryItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DiscoveryItems.
     * @param {DiscoveryItemCreateManyArgs} args - Arguments to create many DiscoveryItems.
     * @example
     * // Create many DiscoveryItems
     * const discoveryItem = await prisma.discoveryItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DiscoveryItemCreateManyArgs>(args?: SelectSubset<T, DiscoveryItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DiscoveryItems and returns the data saved in the database.
     * @param {DiscoveryItemCreateManyAndReturnArgs} args - Arguments to create many DiscoveryItems.
     * @example
     * // Create many DiscoveryItems
     * const discoveryItem = await prisma.discoveryItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DiscoveryItems and only return the `id`
     * const discoveryItemWithIdOnly = await prisma.discoveryItem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DiscoveryItemCreateManyAndReturnArgs>(args?: SelectSubset<T, DiscoveryItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveryItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DiscoveryItem.
     * @param {DiscoveryItemDeleteArgs} args - Arguments to delete one DiscoveryItem.
     * @example
     * // Delete one DiscoveryItem
     * const DiscoveryItem = await prisma.discoveryItem.delete({
     *   where: {
     *     // ... filter to delete one DiscoveryItem
     *   }
     * })
     * 
     */
    delete<T extends DiscoveryItemDeleteArgs>(args: SelectSubset<T, DiscoveryItemDeleteArgs<ExtArgs>>): Prisma__DiscoveryItemClient<$Result.GetResult<Prisma.$DiscoveryItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DiscoveryItem.
     * @param {DiscoveryItemUpdateArgs} args - Arguments to update one DiscoveryItem.
     * @example
     * // Update one DiscoveryItem
     * const discoveryItem = await prisma.discoveryItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DiscoveryItemUpdateArgs>(args: SelectSubset<T, DiscoveryItemUpdateArgs<ExtArgs>>): Prisma__DiscoveryItemClient<$Result.GetResult<Prisma.$DiscoveryItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DiscoveryItems.
     * @param {DiscoveryItemDeleteManyArgs} args - Arguments to filter DiscoveryItems to delete.
     * @example
     * // Delete a few DiscoveryItems
     * const { count } = await prisma.discoveryItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DiscoveryItemDeleteManyArgs>(args?: SelectSubset<T, DiscoveryItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DiscoveryItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DiscoveryItems
     * const discoveryItem = await prisma.discoveryItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DiscoveryItemUpdateManyArgs>(args: SelectSubset<T, DiscoveryItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DiscoveryItems and returns the data updated in the database.
     * @param {DiscoveryItemUpdateManyAndReturnArgs} args - Arguments to update many DiscoveryItems.
     * @example
     * // Update many DiscoveryItems
     * const discoveryItem = await prisma.discoveryItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DiscoveryItems and only return the `id`
     * const discoveryItemWithIdOnly = await prisma.discoveryItem.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DiscoveryItemUpdateManyAndReturnArgs>(args: SelectSubset<T, DiscoveryItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DiscoveryItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DiscoveryItem.
     * @param {DiscoveryItemUpsertArgs} args - Arguments to update or create a DiscoveryItem.
     * @example
     * // Update or create a DiscoveryItem
     * const discoveryItem = await prisma.discoveryItem.upsert({
     *   create: {
     *     // ... data to create a DiscoveryItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DiscoveryItem we want to update
     *   }
     * })
     */
    upsert<T extends DiscoveryItemUpsertArgs>(args: SelectSubset<T, DiscoveryItemUpsertArgs<ExtArgs>>): Prisma__DiscoveryItemClient<$Result.GetResult<Prisma.$DiscoveryItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DiscoveryItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryItemCountArgs} args - Arguments to filter DiscoveryItems to count.
     * @example
     * // Count the number of DiscoveryItems
     * const count = await prisma.discoveryItem.count({
     *   where: {
     *     // ... the filter for the DiscoveryItems we want to count
     *   }
     * })
    **/
    count<T extends DiscoveryItemCountArgs>(
      args?: Subset<T, DiscoveryItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DiscoveryItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DiscoveryItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DiscoveryItemAggregateArgs>(args: Subset<T, DiscoveryItemAggregateArgs>): Prisma.PrismaPromise<GetDiscoveryItemAggregateType<T>>

    /**
     * Group by DiscoveryItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DiscoveryItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DiscoveryItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DiscoveryItemGroupByArgs['orderBy'] }
        : { orderBy?: DiscoveryItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DiscoveryItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDiscoveryItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DiscoveryItem model
   */
  readonly fields: DiscoveryItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DiscoveryItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DiscoveryItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DiscoveryItem model
   */
  interface DiscoveryItemFieldRefs {
    readonly id: FieldRef<"DiscoveryItem", 'String'>
    readonly kind: FieldRef<"DiscoveryItem", 'String'>
    readonly title: FieldRef<"DiscoveryItem", 'String'>
    readonly url: FieldRef<"DiscoveryItem", 'String'>
    readonly platform: FieldRef<"DiscoveryItem", 'String'>
    readonly materiTag: FieldRef<"DiscoveryItem", 'String'>
    readonly metaJson: FieldRef<"DiscoveryItem", 'String'>
    readonly scheduledLabel: FieldRef<"DiscoveryItem", 'String'>
    readonly createdAt: FieldRef<"DiscoveryItem", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DiscoveryItem findUnique
   */
  export type DiscoveryItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
    /**
     * Filter, which DiscoveryItem to fetch.
     */
    where: DiscoveryItemWhereUniqueInput
  }

  /**
   * DiscoveryItem findUniqueOrThrow
   */
  export type DiscoveryItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
    /**
     * Filter, which DiscoveryItem to fetch.
     */
    where: DiscoveryItemWhereUniqueInput
  }

  /**
   * DiscoveryItem findFirst
   */
  export type DiscoveryItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
    /**
     * Filter, which DiscoveryItem to fetch.
     */
    where?: DiscoveryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveryItems to fetch.
     */
    orderBy?: DiscoveryItemOrderByWithRelationInput | DiscoveryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DiscoveryItems.
     */
    cursor?: DiscoveryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveryItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DiscoveryItems.
     */
    distinct?: DiscoveryItemScalarFieldEnum | DiscoveryItemScalarFieldEnum[]
  }

  /**
   * DiscoveryItem findFirstOrThrow
   */
  export type DiscoveryItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
    /**
     * Filter, which DiscoveryItem to fetch.
     */
    where?: DiscoveryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveryItems to fetch.
     */
    orderBy?: DiscoveryItemOrderByWithRelationInput | DiscoveryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DiscoveryItems.
     */
    cursor?: DiscoveryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveryItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DiscoveryItems.
     */
    distinct?: DiscoveryItemScalarFieldEnum | DiscoveryItemScalarFieldEnum[]
  }

  /**
   * DiscoveryItem findMany
   */
  export type DiscoveryItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
    /**
     * Filter, which DiscoveryItems to fetch.
     */
    where?: DiscoveryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DiscoveryItems to fetch.
     */
    orderBy?: DiscoveryItemOrderByWithRelationInput | DiscoveryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DiscoveryItems.
     */
    cursor?: DiscoveryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DiscoveryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DiscoveryItems.
     */
    skip?: number
    distinct?: DiscoveryItemScalarFieldEnum | DiscoveryItemScalarFieldEnum[]
  }

  /**
   * DiscoveryItem create
   */
  export type DiscoveryItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
    /**
     * The data needed to create a DiscoveryItem.
     */
    data: XOR<DiscoveryItemCreateInput, DiscoveryItemUncheckedCreateInput>
  }

  /**
   * DiscoveryItem createMany
   */
  export type DiscoveryItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DiscoveryItems.
     */
    data: DiscoveryItemCreateManyInput | DiscoveryItemCreateManyInput[]
  }

  /**
   * DiscoveryItem createManyAndReturn
   */
  export type DiscoveryItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
    /**
     * The data used to create many DiscoveryItems.
     */
    data: DiscoveryItemCreateManyInput | DiscoveryItemCreateManyInput[]
  }

  /**
   * DiscoveryItem update
   */
  export type DiscoveryItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
    /**
     * The data needed to update a DiscoveryItem.
     */
    data: XOR<DiscoveryItemUpdateInput, DiscoveryItemUncheckedUpdateInput>
    /**
     * Choose, which DiscoveryItem to update.
     */
    where: DiscoveryItemWhereUniqueInput
  }

  /**
   * DiscoveryItem updateMany
   */
  export type DiscoveryItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DiscoveryItems.
     */
    data: XOR<DiscoveryItemUpdateManyMutationInput, DiscoveryItemUncheckedUpdateManyInput>
    /**
     * Filter which DiscoveryItems to update
     */
    where?: DiscoveryItemWhereInput
    /**
     * Limit how many DiscoveryItems to update.
     */
    limit?: number
  }

  /**
   * DiscoveryItem updateManyAndReturn
   */
  export type DiscoveryItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
    /**
     * The data used to update DiscoveryItems.
     */
    data: XOR<DiscoveryItemUpdateManyMutationInput, DiscoveryItemUncheckedUpdateManyInput>
    /**
     * Filter which DiscoveryItems to update
     */
    where?: DiscoveryItemWhereInput
    /**
     * Limit how many DiscoveryItems to update.
     */
    limit?: number
  }

  /**
   * DiscoveryItem upsert
   */
  export type DiscoveryItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
    /**
     * The filter to search for the DiscoveryItem to update in case it exists.
     */
    where: DiscoveryItemWhereUniqueInput
    /**
     * In case the DiscoveryItem found by the `where` argument doesn't exist, create a new DiscoveryItem with this data.
     */
    create: XOR<DiscoveryItemCreateInput, DiscoveryItemUncheckedCreateInput>
    /**
     * In case the DiscoveryItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DiscoveryItemUpdateInput, DiscoveryItemUncheckedUpdateInput>
  }

  /**
   * DiscoveryItem delete
   */
  export type DiscoveryItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
    /**
     * Filter which DiscoveryItem to delete.
     */
    where: DiscoveryItemWhereUniqueInput
  }

  /**
   * DiscoveryItem deleteMany
   */
  export type DiscoveryItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DiscoveryItems to delete
     */
    where?: DiscoveryItemWhereInput
    /**
     * Limit how many DiscoveryItems to delete.
     */
    limit?: number
  }

  /**
   * DiscoveryItem without action
   */
  export type DiscoveryItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DiscoveryItem
     */
    select?: DiscoveryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DiscoveryItem
     */
    omit?: DiscoveryItemOmit<ExtArgs> | null
  }


  /**
   * Model GeneralThread
   */

  export type AggregateGeneralThread = {
    _count: GeneralThreadCountAggregateOutputType | null
    _min: GeneralThreadMinAggregateOutputType | null
    _max: GeneralThreadMaxAggregateOutputType | null
  }

  export type GeneralThreadMinAggregateOutputType = {
    id: string | null
    title: string | null
    updatedAt: Date | null
    createdAt: Date | null
  }

  export type GeneralThreadMaxAggregateOutputType = {
    id: string | null
    title: string | null
    updatedAt: Date | null
    createdAt: Date | null
  }

  export type GeneralThreadCountAggregateOutputType = {
    id: number
    title: number
    updatedAt: number
    createdAt: number
    _all: number
  }


  export type GeneralThreadMinAggregateInputType = {
    id?: true
    title?: true
    updatedAt?: true
    createdAt?: true
  }

  export type GeneralThreadMaxAggregateInputType = {
    id?: true
    title?: true
    updatedAt?: true
    createdAt?: true
  }

  export type GeneralThreadCountAggregateInputType = {
    id?: true
    title?: true
    updatedAt?: true
    createdAt?: true
    _all?: true
  }

  export type GeneralThreadAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GeneralThread to aggregate.
     */
    where?: GeneralThreadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralThreads to fetch.
     */
    orderBy?: GeneralThreadOrderByWithRelationInput | GeneralThreadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GeneralThreadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralThreads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralThreads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GeneralThreads
    **/
    _count?: true | GeneralThreadCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GeneralThreadMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GeneralThreadMaxAggregateInputType
  }

  export type GetGeneralThreadAggregateType<T extends GeneralThreadAggregateArgs> = {
        [P in keyof T & keyof AggregateGeneralThread]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGeneralThread[P]>
      : GetScalarType<T[P], AggregateGeneralThread[P]>
  }




  export type GeneralThreadGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GeneralThreadWhereInput
    orderBy?: GeneralThreadOrderByWithAggregationInput | GeneralThreadOrderByWithAggregationInput[]
    by: GeneralThreadScalarFieldEnum[] | GeneralThreadScalarFieldEnum
    having?: GeneralThreadScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GeneralThreadCountAggregateInputType | true
    _min?: GeneralThreadMinAggregateInputType
    _max?: GeneralThreadMaxAggregateInputType
  }

  export type GeneralThreadGroupByOutputType = {
    id: string
    title: string
    updatedAt: Date
    createdAt: Date
    _count: GeneralThreadCountAggregateOutputType | null
    _min: GeneralThreadMinAggregateOutputType | null
    _max: GeneralThreadMaxAggregateOutputType | null
  }

  type GetGeneralThreadGroupByPayload<T extends GeneralThreadGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GeneralThreadGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GeneralThreadGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GeneralThreadGroupByOutputType[P]>
            : GetScalarType<T[P], GeneralThreadGroupByOutputType[P]>
        }
      >
    >


  export type GeneralThreadSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    updatedAt?: boolean
    createdAt?: boolean
    messages?: boolean | GeneralThread$messagesArgs<ExtArgs>
    _count?: boolean | GeneralThreadCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["generalThread"]>

  export type GeneralThreadSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    updatedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["generalThread"]>

  export type GeneralThreadSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    updatedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["generalThread"]>

  export type GeneralThreadSelectScalar = {
    id?: boolean
    title?: boolean
    updatedAt?: boolean
    createdAt?: boolean
  }

  export type GeneralThreadOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "updatedAt" | "createdAt", ExtArgs["result"]["generalThread"]>
  export type GeneralThreadInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    messages?: boolean | GeneralThread$messagesArgs<ExtArgs>
    _count?: boolean | GeneralThreadCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type GeneralThreadIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type GeneralThreadIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $GeneralThreadPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GeneralThread"
    objects: {
      messages: Prisma.$GeneralMessagePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      updatedAt: Date
      createdAt: Date
    }, ExtArgs["result"]["generalThread"]>
    composites: {}
  }

  type GeneralThreadGetPayload<S extends boolean | null | undefined | GeneralThreadDefaultArgs> = $Result.GetResult<Prisma.$GeneralThreadPayload, S>

  type GeneralThreadCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GeneralThreadFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GeneralThreadCountAggregateInputType | true
    }

  export interface GeneralThreadDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GeneralThread'], meta: { name: 'GeneralThread' } }
    /**
     * Find zero or one GeneralThread that matches the filter.
     * @param {GeneralThreadFindUniqueArgs} args - Arguments to find a GeneralThread
     * @example
     * // Get one GeneralThread
     * const generalThread = await prisma.generalThread.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GeneralThreadFindUniqueArgs>(args: SelectSubset<T, GeneralThreadFindUniqueArgs<ExtArgs>>): Prisma__GeneralThreadClient<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GeneralThread that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GeneralThreadFindUniqueOrThrowArgs} args - Arguments to find a GeneralThread
     * @example
     * // Get one GeneralThread
     * const generalThread = await prisma.generalThread.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GeneralThreadFindUniqueOrThrowArgs>(args: SelectSubset<T, GeneralThreadFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GeneralThreadClient<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GeneralThread that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralThreadFindFirstArgs} args - Arguments to find a GeneralThread
     * @example
     * // Get one GeneralThread
     * const generalThread = await prisma.generalThread.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GeneralThreadFindFirstArgs>(args?: SelectSubset<T, GeneralThreadFindFirstArgs<ExtArgs>>): Prisma__GeneralThreadClient<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GeneralThread that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralThreadFindFirstOrThrowArgs} args - Arguments to find a GeneralThread
     * @example
     * // Get one GeneralThread
     * const generalThread = await prisma.generalThread.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GeneralThreadFindFirstOrThrowArgs>(args?: SelectSubset<T, GeneralThreadFindFirstOrThrowArgs<ExtArgs>>): Prisma__GeneralThreadClient<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GeneralThreads that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralThreadFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GeneralThreads
     * const generalThreads = await prisma.generalThread.findMany()
     * 
     * // Get first 10 GeneralThreads
     * const generalThreads = await prisma.generalThread.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const generalThreadWithIdOnly = await prisma.generalThread.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GeneralThreadFindManyArgs>(args?: SelectSubset<T, GeneralThreadFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GeneralThread.
     * @param {GeneralThreadCreateArgs} args - Arguments to create a GeneralThread.
     * @example
     * // Create one GeneralThread
     * const GeneralThread = await prisma.generalThread.create({
     *   data: {
     *     // ... data to create a GeneralThread
     *   }
     * })
     * 
     */
    create<T extends GeneralThreadCreateArgs>(args: SelectSubset<T, GeneralThreadCreateArgs<ExtArgs>>): Prisma__GeneralThreadClient<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GeneralThreads.
     * @param {GeneralThreadCreateManyArgs} args - Arguments to create many GeneralThreads.
     * @example
     * // Create many GeneralThreads
     * const generalThread = await prisma.generalThread.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GeneralThreadCreateManyArgs>(args?: SelectSubset<T, GeneralThreadCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GeneralThreads and returns the data saved in the database.
     * @param {GeneralThreadCreateManyAndReturnArgs} args - Arguments to create many GeneralThreads.
     * @example
     * // Create many GeneralThreads
     * const generalThread = await prisma.generalThread.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GeneralThreads and only return the `id`
     * const generalThreadWithIdOnly = await prisma.generalThread.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GeneralThreadCreateManyAndReturnArgs>(args?: SelectSubset<T, GeneralThreadCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GeneralThread.
     * @param {GeneralThreadDeleteArgs} args - Arguments to delete one GeneralThread.
     * @example
     * // Delete one GeneralThread
     * const GeneralThread = await prisma.generalThread.delete({
     *   where: {
     *     // ... filter to delete one GeneralThread
     *   }
     * })
     * 
     */
    delete<T extends GeneralThreadDeleteArgs>(args: SelectSubset<T, GeneralThreadDeleteArgs<ExtArgs>>): Prisma__GeneralThreadClient<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GeneralThread.
     * @param {GeneralThreadUpdateArgs} args - Arguments to update one GeneralThread.
     * @example
     * // Update one GeneralThread
     * const generalThread = await prisma.generalThread.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GeneralThreadUpdateArgs>(args: SelectSubset<T, GeneralThreadUpdateArgs<ExtArgs>>): Prisma__GeneralThreadClient<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GeneralThreads.
     * @param {GeneralThreadDeleteManyArgs} args - Arguments to filter GeneralThreads to delete.
     * @example
     * // Delete a few GeneralThreads
     * const { count } = await prisma.generalThread.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GeneralThreadDeleteManyArgs>(args?: SelectSubset<T, GeneralThreadDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GeneralThreads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralThreadUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GeneralThreads
     * const generalThread = await prisma.generalThread.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GeneralThreadUpdateManyArgs>(args: SelectSubset<T, GeneralThreadUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GeneralThreads and returns the data updated in the database.
     * @param {GeneralThreadUpdateManyAndReturnArgs} args - Arguments to update many GeneralThreads.
     * @example
     * // Update many GeneralThreads
     * const generalThread = await prisma.generalThread.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GeneralThreads and only return the `id`
     * const generalThreadWithIdOnly = await prisma.generalThread.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GeneralThreadUpdateManyAndReturnArgs>(args: SelectSubset<T, GeneralThreadUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GeneralThread.
     * @param {GeneralThreadUpsertArgs} args - Arguments to update or create a GeneralThread.
     * @example
     * // Update or create a GeneralThread
     * const generalThread = await prisma.generalThread.upsert({
     *   create: {
     *     // ... data to create a GeneralThread
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GeneralThread we want to update
     *   }
     * })
     */
    upsert<T extends GeneralThreadUpsertArgs>(args: SelectSubset<T, GeneralThreadUpsertArgs<ExtArgs>>): Prisma__GeneralThreadClient<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GeneralThreads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralThreadCountArgs} args - Arguments to filter GeneralThreads to count.
     * @example
     * // Count the number of GeneralThreads
     * const count = await prisma.generalThread.count({
     *   where: {
     *     // ... the filter for the GeneralThreads we want to count
     *   }
     * })
    **/
    count<T extends GeneralThreadCountArgs>(
      args?: Subset<T, GeneralThreadCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GeneralThreadCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GeneralThread.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralThreadAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GeneralThreadAggregateArgs>(args: Subset<T, GeneralThreadAggregateArgs>): Prisma.PrismaPromise<GetGeneralThreadAggregateType<T>>

    /**
     * Group by GeneralThread.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralThreadGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GeneralThreadGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GeneralThreadGroupByArgs['orderBy'] }
        : { orderBy?: GeneralThreadGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GeneralThreadGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGeneralThreadGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GeneralThread model
   */
  readonly fields: GeneralThreadFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GeneralThread.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GeneralThreadClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    messages<T extends GeneralThread$messagesArgs<ExtArgs> = {}>(args?: Subset<T, GeneralThread$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GeneralThread model
   */
  interface GeneralThreadFieldRefs {
    readonly id: FieldRef<"GeneralThread", 'String'>
    readonly title: FieldRef<"GeneralThread", 'String'>
    readonly updatedAt: FieldRef<"GeneralThread", 'DateTime'>
    readonly createdAt: FieldRef<"GeneralThread", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * GeneralThread findUnique
   */
  export type GeneralThreadFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralThreadInclude<ExtArgs> | null
    /**
     * Filter, which GeneralThread to fetch.
     */
    where: GeneralThreadWhereUniqueInput
  }

  /**
   * GeneralThread findUniqueOrThrow
   */
  export type GeneralThreadFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralThreadInclude<ExtArgs> | null
    /**
     * Filter, which GeneralThread to fetch.
     */
    where: GeneralThreadWhereUniqueInput
  }

  /**
   * GeneralThread findFirst
   */
  export type GeneralThreadFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralThreadInclude<ExtArgs> | null
    /**
     * Filter, which GeneralThread to fetch.
     */
    where?: GeneralThreadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralThreads to fetch.
     */
    orderBy?: GeneralThreadOrderByWithRelationInput | GeneralThreadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GeneralThreads.
     */
    cursor?: GeneralThreadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralThreads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralThreads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GeneralThreads.
     */
    distinct?: GeneralThreadScalarFieldEnum | GeneralThreadScalarFieldEnum[]
  }

  /**
   * GeneralThread findFirstOrThrow
   */
  export type GeneralThreadFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralThreadInclude<ExtArgs> | null
    /**
     * Filter, which GeneralThread to fetch.
     */
    where?: GeneralThreadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralThreads to fetch.
     */
    orderBy?: GeneralThreadOrderByWithRelationInput | GeneralThreadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GeneralThreads.
     */
    cursor?: GeneralThreadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralThreads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralThreads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GeneralThreads.
     */
    distinct?: GeneralThreadScalarFieldEnum | GeneralThreadScalarFieldEnum[]
  }

  /**
   * GeneralThread findMany
   */
  export type GeneralThreadFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralThreadInclude<ExtArgs> | null
    /**
     * Filter, which GeneralThreads to fetch.
     */
    where?: GeneralThreadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralThreads to fetch.
     */
    orderBy?: GeneralThreadOrderByWithRelationInput | GeneralThreadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GeneralThreads.
     */
    cursor?: GeneralThreadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralThreads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralThreads.
     */
    skip?: number
    distinct?: GeneralThreadScalarFieldEnum | GeneralThreadScalarFieldEnum[]
  }

  /**
   * GeneralThread create
   */
  export type GeneralThreadCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralThreadInclude<ExtArgs> | null
    /**
     * The data needed to create a GeneralThread.
     */
    data: XOR<GeneralThreadCreateInput, GeneralThreadUncheckedCreateInput>
  }

  /**
   * GeneralThread createMany
   */
  export type GeneralThreadCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GeneralThreads.
     */
    data: GeneralThreadCreateManyInput | GeneralThreadCreateManyInput[]
  }

  /**
   * GeneralThread createManyAndReturn
   */
  export type GeneralThreadCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * The data used to create many GeneralThreads.
     */
    data: GeneralThreadCreateManyInput | GeneralThreadCreateManyInput[]
  }

  /**
   * GeneralThread update
   */
  export type GeneralThreadUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralThreadInclude<ExtArgs> | null
    /**
     * The data needed to update a GeneralThread.
     */
    data: XOR<GeneralThreadUpdateInput, GeneralThreadUncheckedUpdateInput>
    /**
     * Choose, which GeneralThread to update.
     */
    where: GeneralThreadWhereUniqueInput
  }

  /**
   * GeneralThread updateMany
   */
  export type GeneralThreadUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GeneralThreads.
     */
    data: XOR<GeneralThreadUpdateManyMutationInput, GeneralThreadUncheckedUpdateManyInput>
    /**
     * Filter which GeneralThreads to update
     */
    where?: GeneralThreadWhereInput
    /**
     * Limit how many GeneralThreads to update.
     */
    limit?: number
  }

  /**
   * GeneralThread updateManyAndReturn
   */
  export type GeneralThreadUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * The data used to update GeneralThreads.
     */
    data: XOR<GeneralThreadUpdateManyMutationInput, GeneralThreadUncheckedUpdateManyInput>
    /**
     * Filter which GeneralThreads to update
     */
    where?: GeneralThreadWhereInput
    /**
     * Limit how many GeneralThreads to update.
     */
    limit?: number
  }

  /**
   * GeneralThread upsert
   */
  export type GeneralThreadUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralThreadInclude<ExtArgs> | null
    /**
     * The filter to search for the GeneralThread to update in case it exists.
     */
    where: GeneralThreadWhereUniqueInput
    /**
     * In case the GeneralThread found by the `where` argument doesn't exist, create a new GeneralThread with this data.
     */
    create: XOR<GeneralThreadCreateInput, GeneralThreadUncheckedCreateInput>
    /**
     * In case the GeneralThread was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GeneralThreadUpdateInput, GeneralThreadUncheckedUpdateInput>
  }

  /**
   * GeneralThread delete
   */
  export type GeneralThreadDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralThreadInclude<ExtArgs> | null
    /**
     * Filter which GeneralThread to delete.
     */
    where: GeneralThreadWhereUniqueInput
  }

  /**
   * GeneralThread deleteMany
   */
  export type GeneralThreadDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GeneralThreads to delete
     */
    where?: GeneralThreadWhereInput
    /**
     * Limit how many GeneralThreads to delete.
     */
    limit?: number
  }

  /**
   * GeneralThread.messages
   */
  export type GeneralThread$messagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageInclude<ExtArgs> | null
    where?: GeneralMessageWhereInput
    orderBy?: GeneralMessageOrderByWithRelationInput | GeneralMessageOrderByWithRelationInput[]
    cursor?: GeneralMessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GeneralMessageScalarFieldEnum | GeneralMessageScalarFieldEnum[]
  }

  /**
   * GeneralThread without action
   */
  export type GeneralThreadDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralThread
     */
    select?: GeneralThreadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralThread
     */
    omit?: GeneralThreadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralThreadInclude<ExtArgs> | null
  }


  /**
   * Model GeneralMessage
   */

  export type AggregateGeneralMessage = {
    _count: GeneralMessageCountAggregateOutputType | null
    _min: GeneralMessageMinAggregateOutputType | null
    _max: GeneralMessageMaxAggregateOutputType | null
  }

  export type GeneralMessageMinAggregateOutputType = {
    id: string | null
    threadId: string | null
    role: string | null
    content: string | null
    createdAt: Date | null
  }

  export type GeneralMessageMaxAggregateOutputType = {
    id: string | null
    threadId: string | null
    role: string | null
    content: string | null
    createdAt: Date | null
  }

  export type GeneralMessageCountAggregateOutputType = {
    id: number
    threadId: number
    role: number
    content: number
    createdAt: number
    _all: number
  }


  export type GeneralMessageMinAggregateInputType = {
    id?: true
    threadId?: true
    role?: true
    content?: true
    createdAt?: true
  }

  export type GeneralMessageMaxAggregateInputType = {
    id?: true
    threadId?: true
    role?: true
    content?: true
    createdAt?: true
  }

  export type GeneralMessageCountAggregateInputType = {
    id?: true
    threadId?: true
    role?: true
    content?: true
    createdAt?: true
    _all?: true
  }

  export type GeneralMessageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GeneralMessage to aggregate.
     */
    where?: GeneralMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralMessages to fetch.
     */
    orderBy?: GeneralMessageOrderByWithRelationInput | GeneralMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GeneralMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GeneralMessages
    **/
    _count?: true | GeneralMessageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GeneralMessageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GeneralMessageMaxAggregateInputType
  }

  export type GetGeneralMessageAggregateType<T extends GeneralMessageAggregateArgs> = {
        [P in keyof T & keyof AggregateGeneralMessage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGeneralMessage[P]>
      : GetScalarType<T[P], AggregateGeneralMessage[P]>
  }




  export type GeneralMessageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GeneralMessageWhereInput
    orderBy?: GeneralMessageOrderByWithAggregationInput | GeneralMessageOrderByWithAggregationInput[]
    by: GeneralMessageScalarFieldEnum[] | GeneralMessageScalarFieldEnum
    having?: GeneralMessageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GeneralMessageCountAggregateInputType | true
    _min?: GeneralMessageMinAggregateInputType
    _max?: GeneralMessageMaxAggregateInputType
  }

  export type GeneralMessageGroupByOutputType = {
    id: string
    threadId: string
    role: string
    content: string
    createdAt: Date
    _count: GeneralMessageCountAggregateOutputType | null
    _min: GeneralMessageMinAggregateOutputType | null
    _max: GeneralMessageMaxAggregateOutputType | null
  }

  type GetGeneralMessageGroupByPayload<T extends GeneralMessageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GeneralMessageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GeneralMessageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GeneralMessageGroupByOutputType[P]>
            : GetScalarType<T[P], GeneralMessageGroupByOutputType[P]>
        }
      >
    >


  export type GeneralMessageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    threadId?: boolean
    role?: boolean
    content?: boolean
    createdAt?: boolean
    thread?: boolean | GeneralThreadDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["generalMessage"]>

  export type GeneralMessageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    threadId?: boolean
    role?: boolean
    content?: boolean
    createdAt?: boolean
    thread?: boolean | GeneralThreadDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["generalMessage"]>

  export type GeneralMessageSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    threadId?: boolean
    role?: boolean
    content?: boolean
    createdAt?: boolean
    thread?: boolean | GeneralThreadDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["generalMessage"]>

  export type GeneralMessageSelectScalar = {
    id?: boolean
    threadId?: boolean
    role?: boolean
    content?: boolean
    createdAt?: boolean
  }

  export type GeneralMessageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "threadId" | "role" | "content" | "createdAt", ExtArgs["result"]["generalMessage"]>
  export type GeneralMessageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    thread?: boolean | GeneralThreadDefaultArgs<ExtArgs>
  }
  export type GeneralMessageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    thread?: boolean | GeneralThreadDefaultArgs<ExtArgs>
  }
  export type GeneralMessageIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    thread?: boolean | GeneralThreadDefaultArgs<ExtArgs>
  }

  export type $GeneralMessagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GeneralMessage"
    objects: {
      thread: Prisma.$GeneralThreadPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      threadId: string
      role: string
      content: string
      createdAt: Date
    }, ExtArgs["result"]["generalMessage"]>
    composites: {}
  }

  type GeneralMessageGetPayload<S extends boolean | null | undefined | GeneralMessageDefaultArgs> = $Result.GetResult<Prisma.$GeneralMessagePayload, S>

  type GeneralMessageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GeneralMessageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GeneralMessageCountAggregateInputType | true
    }

  export interface GeneralMessageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GeneralMessage'], meta: { name: 'GeneralMessage' } }
    /**
     * Find zero or one GeneralMessage that matches the filter.
     * @param {GeneralMessageFindUniqueArgs} args - Arguments to find a GeneralMessage
     * @example
     * // Get one GeneralMessage
     * const generalMessage = await prisma.generalMessage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GeneralMessageFindUniqueArgs>(args: SelectSubset<T, GeneralMessageFindUniqueArgs<ExtArgs>>): Prisma__GeneralMessageClient<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GeneralMessage that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GeneralMessageFindUniqueOrThrowArgs} args - Arguments to find a GeneralMessage
     * @example
     * // Get one GeneralMessage
     * const generalMessage = await prisma.generalMessage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GeneralMessageFindUniqueOrThrowArgs>(args: SelectSubset<T, GeneralMessageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GeneralMessageClient<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GeneralMessage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralMessageFindFirstArgs} args - Arguments to find a GeneralMessage
     * @example
     * // Get one GeneralMessage
     * const generalMessage = await prisma.generalMessage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GeneralMessageFindFirstArgs>(args?: SelectSubset<T, GeneralMessageFindFirstArgs<ExtArgs>>): Prisma__GeneralMessageClient<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GeneralMessage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralMessageFindFirstOrThrowArgs} args - Arguments to find a GeneralMessage
     * @example
     * // Get one GeneralMessage
     * const generalMessage = await prisma.generalMessage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GeneralMessageFindFirstOrThrowArgs>(args?: SelectSubset<T, GeneralMessageFindFirstOrThrowArgs<ExtArgs>>): Prisma__GeneralMessageClient<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GeneralMessages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralMessageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GeneralMessages
     * const generalMessages = await prisma.generalMessage.findMany()
     * 
     * // Get first 10 GeneralMessages
     * const generalMessages = await prisma.generalMessage.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const generalMessageWithIdOnly = await prisma.generalMessage.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GeneralMessageFindManyArgs>(args?: SelectSubset<T, GeneralMessageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GeneralMessage.
     * @param {GeneralMessageCreateArgs} args - Arguments to create a GeneralMessage.
     * @example
     * // Create one GeneralMessage
     * const GeneralMessage = await prisma.generalMessage.create({
     *   data: {
     *     // ... data to create a GeneralMessage
     *   }
     * })
     * 
     */
    create<T extends GeneralMessageCreateArgs>(args: SelectSubset<T, GeneralMessageCreateArgs<ExtArgs>>): Prisma__GeneralMessageClient<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GeneralMessages.
     * @param {GeneralMessageCreateManyArgs} args - Arguments to create many GeneralMessages.
     * @example
     * // Create many GeneralMessages
     * const generalMessage = await prisma.generalMessage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GeneralMessageCreateManyArgs>(args?: SelectSubset<T, GeneralMessageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GeneralMessages and returns the data saved in the database.
     * @param {GeneralMessageCreateManyAndReturnArgs} args - Arguments to create many GeneralMessages.
     * @example
     * // Create many GeneralMessages
     * const generalMessage = await prisma.generalMessage.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GeneralMessages and only return the `id`
     * const generalMessageWithIdOnly = await prisma.generalMessage.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GeneralMessageCreateManyAndReturnArgs>(args?: SelectSubset<T, GeneralMessageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GeneralMessage.
     * @param {GeneralMessageDeleteArgs} args - Arguments to delete one GeneralMessage.
     * @example
     * // Delete one GeneralMessage
     * const GeneralMessage = await prisma.generalMessage.delete({
     *   where: {
     *     // ... filter to delete one GeneralMessage
     *   }
     * })
     * 
     */
    delete<T extends GeneralMessageDeleteArgs>(args: SelectSubset<T, GeneralMessageDeleteArgs<ExtArgs>>): Prisma__GeneralMessageClient<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GeneralMessage.
     * @param {GeneralMessageUpdateArgs} args - Arguments to update one GeneralMessage.
     * @example
     * // Update one GeneralMessage
     * const generalMessage = await prisma.generalMessage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GeneralMessageUpdateArgs>(args: SelectSubset<T, GeneralMessageUpdateArgs<ExtArgs>>): Prisma__GeneralMessageClient<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GeneralMessages.
     * @param {GeneralMessageDeleteManyArgs} args - Arguments to filter GeneralMessages to delete.
     * @example
     * // Delete a few GeneralMessages
     * const { count } = await prisma.generalMessage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GeneralMessageDeleteManyArgs>(args?: SelectSubset<T, GeneralMessageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GeneralMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralMessageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GeneralMessages
     * const generalMessage = await prisma.generalMessage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GeneralMessageUpdateManyArgs>(args: SelectSubset<T, GeneralMessageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GeneralMessages and returns the data updated in the database.
     * @param {GeneralMessageUpdateManyAndReturnArgs} args - Arguments to update many GeneralMessages.
     * @example
     * // Update many GeneralMessages
     * const generalMessage = await prisma.generalMessage.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GeneralMessages and only return the `id`
     * const generalMessageWithIdOnly = await prisma.generalMessage.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GeneralMessageUpdateManyAndReturnArgs>(args: SelectSubset<T, GeneralMessageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GeneralMessage.
     * @param {GeneralMessageUpsertArgs} args - Arguments to update or create a GeneralMessage.
     * @example
     * // Update or create a GeneralMessage
     * const generalMessage = await prisma.generalMessage.upsert({
     *   create: {
     *     // ... data to create a GeneralMessage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GeneralMessage we want to update
     *   }
     * })
     */
    upsert<T extends GeneralMessageUpsertArgs>(args: SelectSubset<T, GeneralMessageUpsertArgs<ExtArgs>>): Prisma__GeneralMessageClient<$Result.GetResult<Prisma.$GeneralMessagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GeneralMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralMessageCountArgs} args - Arguments to filter GeneralMessages to count.
     * @example
     * // Count the number of GeneralMessages
     * const count = await prisma.generalMessage.count({
     *   where: {
     *     // ... the filter for the GeneralMessages we want to count
     *   }
     * })
    **/
    count<T extends GeneralMessageCountArgs>(
      args?: Subset<T, GeneralMessageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GeneralMessageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GeneralMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralMessageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GeneralMessageAggregateArgs>(args: Subset<T, GeneralMessageAggregateArgs>): Prisma.PrismaPromise<GetGeneralMessageAggregateType<T>>

    /**
     * Group by GeneralMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GeneralMessageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GeneralMessageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GeneralMessageGroupByArgs['orderBy'] }
        : { orderBy?: GeneralMessageGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GeneralMessageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGeneralMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GeneralMessage model
   */
  readonly fields: GeneralMessageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GeneralMessage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GeneralMessageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    thread<T extends GeneralThreadDefaultArgs<ExtArgs> = {}>(args?: Subset<T, GeneralThreadDefaultArgs<ExtArgs>>): Prisma__GeneralThreadClient<$Result.GetResult<Prisma.$GeneralThreadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GeneralMessage model
   */
  interface GeneralMessageFieldRefs {
    readonly id: FieldRef<"GeneralMessage", 'String'>
    readonly threadId: FieldRef<"GeneralMessage", 'String'>
    readonly role: FieldRef<"GeneralMessage", 'String'>
    readonly content: FieldRef<"GeneralMessage", 'String'>
    readonly createdAt: FieldRef<"GeneralMessage", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * GeneralMessage findUnique
   */
  export type GeneralMessageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageInclude<ExtArgs> | null
    /**
     * Filter, which GeneralMessage to fetch.
     */
    where: GeneralMessageWhereUniqueInput
  }

  /**
   * GeneralMessage findUniqueOrThrow
   */
  export type GeneralMessageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageInclude<ExtArgs> | null
    /**
     * Filter, which GeneralMessage to fetch.
     */
    where: GeneralMessageWhereUniqueInput
  }

  /**
   * GeneralMessage findFirst
   */
  export type GeneralMessageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageInclude<ExtArgs> | null
    /**
     * Filter, which GeneralMessage to fetch.
     */
    where?: GeneralMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralMessages to fetch.
     */
    orderBy?: GeneralMessageOrderByWithRelationInput | GeneralMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GeneralMessages.
     */
    cursor?: GeneralMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GeneralMessages.
     */
    distinct?: GeneralMessageScalarFieldEnum | GeneralMessageScalarFieldEnum[]
  }

  /**
   * GeneralMessage findFirstOrThrow
   */
  export type GeneralMessageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageInclude<ExtArgs> | null
    /**
     * Filter, which GeneralMessage to fetch.
     */
    where?: GeneralMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralMessages to fetch.
     */
    orderBy?: GeneralMessageOrderByWithRelationInput | GeneralMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GeneralMessages.
     */
    cursor?: GeneralMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GeneralMessages.
     */
    distinct?: GeneralMessageScalarFieldEnum | GeneralMessageScalarFieldEnum[]
  }

  /**
   * GeneralMessage findMany
   */
  export type GeneralMessageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageInclude<ExtArgs> | null
    /**
     * Filter, which GeneralMessages to fetch.
     */
    where?: GeneralMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GeneralMessages to fetch.
     */
    orderBy?: GeneralMessageOrderByWithRelationInput | GeneralMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GeneralMessages.
     */
    cursor?: GeneralMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GeneralMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GeneralMessages.
     */
    skip?: number
    distinct?: GeneralMessageScalarFieldEnum | GeneralMessageScalarFieldEnum[]
  }

  /**
   * GeneralMessage create
   */
  export type GeneralMessageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageInclude<ExtArgs> | null
    /**
     * The data needed to create a GeneralMessage.
     */
    data: XOR<GeneralMessageCreateInput, GeneralMessageUncheckedCreateInput>
  }

  /**
   * GeneralMessage createMany
   */
  export type GeneralMessageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GeneralMessages.
     */
    data: GeneralMessageCreateManyInput | GeneralMessageCreateManyInput[]
  }

  /**
   * GeneralMessage createManyAndReturn
   */
  export type GeneralMessageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * The data used to create many GeneralMessages.
     */
    data: GeneralMessageCreateManyInput | GeneralMessageCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GeneralMessage update
   */
  export type GeneralMessageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageInclude<ExtArgs> | null
    /**
     * The data needed to update a GeneralMessage.
     */
    data: XOR<GeneralMessageUpdateInput, GeneralMessageUncheckedUpdateInput>
    /**
     * Choose, which GeneralMessage to update.
     */
    where: GeneralMessageWhereUniqueInput
  }

  /**
   * GeneralMessage updateMany
   */
  export type GeneralMessageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GeneralMessages.
     */
    data: XOR<GeneralMessageUpdateManyMutationInput, GeneralMessageUncheckedUpdateManyInput>
    /**
     * Filter which GeneralMessages to update
     */
    where?: GeneralMessageWhereInput
    /**
     * Limit how many GeneralMessages to update.
     */
    limit?: number
  }

  /**
   * GeneralMessage updateManyAndReturn
   */
  export type GeneralMessageUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * The data used to update GeneralMessages.
     */
    data: XOR<GeneralMessageUpdateManyMutationInput, GeneralMessageUncheckedUpdateManyInput>
    /**
     * Filter which GeneralMessages to update
     */
    where?: GeneralMessageWhereInput
    /**
     * Limit how many GeneralMessages to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * GeneralMessage upsert
   */
  export type GeneralMessageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageInclude<ExtArgs> | null
    /**
     * The filter to search for the GeneralMessage to update in case it exists.
     */
    where: GeneralMessageWhereUniqueInput
    /**
     * In case the GeneralMessage found by the `where` argument doesn't exist, create a new GeneralMessage with this data.
     */
    create: XOR<GeneralMessageCreateInput, GeneralMessageUncheckedCreateInput>
    /**
     * In case the GeneralMessage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GeneralMessageUpdateInput, GeneralMessageUncheckedUpdateInput>
  }

  /**
   * GeneralMessage delete
   */
  export type GeneralMessageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageInclude<ExtArgs> | null
    /**
     * Filter which GeneralMessage to delete.
     */
    where: GeneralMessageWhereUniqueInput
  }

  /**
   * GeneralMessage deleteMany
   */
  export type GeneralMessageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GeneralMessages to delete
     */
    where?: GeneralMessageWhereInput
    /**
     * Limit how many GeneralMessages to delete.
     */
    limit?: number
  }

  /**
   * GeneralMessage without action
   */
  export type GeneralMessageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GeneralMessage
     */
    select?: GeneralMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GeneralMessage
     */
    omit?: GeneralMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GeneralMessageInclude<ExtArgs> | null
  }


  /**
   * Model SyncLog
   */

  export type AggregateSyncLog = {
    _count: SyncLogCountAggregateOutputType | null
    _avg: SyncLogAvgAggregateOutputType | null
    _sum: SyncLogSumAggregateOutputType | null
    _min: SyncLogMinAggregateOutputType | null
    _max: SyncLogMaxAggregateOutputType | null
  }

  export type SyncLogAvgAggregateOutputType = {
    statusCode: number | null
  }

  export type SyncLogSumAggregateOutputType = {
    statusCode: number | null
  }

  export type SyncLogMinAggregateOutputType = {
    id: string | null
    endpoint: string | null
    statusCode: number | null
    summary: string | null
    createdAt: Date | null
  }

  export type SyncLogMaxAggregateOutputType = {
    id: string | null
    endpoint: string | null
    statusCode: number | null
    summary: string | null
    createdAt: Date | null
  }

  export type SyncLogCountAggregateOutputType = {
    id: number
    endpoint: number
    statusCode: number
    summary: number
    createdAt: number
    _all: number
  }


  export type SyncLogAvgAggregateInputType = {
    statusCode?: true
  }

  export type SyncLogSumAggregateInputType = {
    statusCode?: true
  }

  export type SyncLogMinAggregateInputType = {
    id?: true
    endpoint?: true
    statusCode?: true
    summary?: true
    createdAt?: true
  }

  export type SyncLogMaxAggregateInputType = {
    id?: true
    endpoint?: true
    statusCode?: true
    summary?: true
    createdAt?: true
  }

  export type SyncLogCountAggregateInputType = {
    id?: true
    endpoint?: true
    statusCode?: true
    summary?: true
    createdAt?: true
    _all?: true
  }

  export type SyncLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SyncLog to aggregate.
     */
    where?: SyncLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SyncLogs to fetch.
     */
    orderBy?: SyncLogOrderByWithRelationInput | SyncLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SyncLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SyncLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SyncLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SyncLogs
    **/
    _count?: true | SyncLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SyncLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SyncLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SyncLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SyncLogMaxAggregateInputType
  }

  export type GetSyncLogAggregateType<T extends SyncLogAggregateArgs> = {
        [P in keyof T & keyof AggregateSyncLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSyncLog[P]>
      : GetScalarType<T[P], AggregateSyncLog[P]>
  }




  export type SyncLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SyncLogWhereInput
    orderBy?: SyncLogOrderByWithAggregationInput | SyncLogOrderByWithAggregationInput[]
    by: SyncLogScalarFieldEnum[] | SyncLogScalarFieldEnum
    having?: SyncLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SyncLogCountAggregateInputType | true
    _avg?: SyncLogAvgAggregateInputType
    _sum?: SyncLogSumAggregateInputType
    _min?: SyncLogMinAggregateInputType
    _max?: SyncLogMaxAggregateInputType
  }

  export type SyncLogGroupByOutputType = {
    id: string
    endpoint: string
    statusCode: number
    summary: string
    createdAt: Date
    _count: SyncLogCountAggregateOutputType | null
    _avg: SyncLogAvgAggregateOutputType | null
    _sum: SyncLogSumAggregateOutputType | null
    _min: SyncLogMinAggregateOutputType | null
    _max: SyncLogMaxAggregateOutputType | null
  }

  type GetSyncLogGroupByPayload<T extends SyncLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SyncLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SyncLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SyncLogGroupByOutputType[P]>
            : GetScalarType<T[P], SyncLogGroupByOutputType[P]>
        }
      >
    >


  export type SyncLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    endpoint?: boolean
    statusCode?: boolean
    summary?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["syncLog"]>

  export type SyncLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    endpoint?: boolean
    statusCode?: boolean
    summary?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["syncLog"]>

  export type SyncLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    endpoint?: boolean
    statusCode?: boolean
    summary?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["syncLog"]>

  export type SyncLogSelectScalar = {
    id?: boolean
    endpoint?: boolean
    statusCode?: boolean
    summary?: boolean
    createdAt?: boolean
  }

  export type SyncLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "endpoint" | "statusCode" | "summary" | "createdAt", ExtArgs["result"]["syncLog"]>

  export type $SyncLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SyncLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      endpoint: string
      statusCode: number
      summary: string
      createdAt: Date
    }, ExtArgs["result"]["syncLog"]>
    composites: {}
  }

  type SyncLogGetPayload<S extends boolean | null | undefined | SyncLogDefaultArgs> = $Result.GetResult<Prisma.$SyncLogPayload, S>

  type SyncLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SyncLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SyncLogCountAggregateInputType | true
    }

  export interface SyncLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SyncLog'], meta: { name: 'SyncLog' } }
    /**
     * Find zero or one SyncLog that matches the filter.
     * @param {SyncLogFindUniqueArgs} args - Arguments to find a SyncLog
     * @example
     * // Get one SyncLog
     * const syncLog = await prisma.syncLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SyncLogFindUniqueArgs>(args: SelectSubset<T, SyncLogFindUniqueArgs<ExtArgs>>): Prisma__SyncLogClient<$Result.GetResult<Prisma.$SyncLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SyncLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SyncLogFindUniqueOrThrowArgs} args - Arguments to find a SyncLog
     * @example
     * // Get one SyncLog
     * const syncLog = await prisma.syncLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SyncLogFindUniqueOrThrowArgs>(args: SelectSubset<T, SyncLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SyncLogClient<$Result.GetResult<Prisma.$SyncLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SyncLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SyncLogFindFirstArgs} args - Arguments to find a SyncLog
     * @example
     * // Get one SyncLog
     * const syncLog = await prisma.syncLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SyncLogFindFirstArgs>(args?: SelectSubset<T, SyncLogFindFirstArgs<ExtArgs>>): Prisma__SyncLogClient<$Result.GetResult<Prisma.$SyncLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SyncLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SyncLogFindFirstOrThrowArgs} args - Arguments to find a SyncLog
     * @example
     * // Get one SyncLog
     * const syncLog = await prisma.syncLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SyncLogFindFirstOrThrowArgs>(args?: SelectSubset<T, SyncLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__SyncLogClient<$Result.GetResult<Prisma.$SyncLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SyncLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SyncLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SyncLogs
     * const syncLogs = await prisma.syncLog.findMany()
     * 
     * // Get first 10 SyncLogs
     * const syncLogs = await prisma.syncLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const syncLogWithIdOnly = await prisma.syncLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SyncLogFindManyArgs>(args?: SelectSubset<T, SyncLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SyncLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SyncLog.
     * @param {SyncLogCreateArgs} args - Arguments to create a SyncLog.
     * @example
     * // Create one SyncLog
     * const SyncLog = await prisma.syncLog.create({
     *   data: {
     *     // ... data to create a SyncLog
     *   }
     * })
     * 
     */
    create<T extends SyncLogCreateArgs>(args: SelectSubset<T, SyncLogCreateArgs<ExtArgs>>): Prisma__SyncLogClient<$Result.GetResult<Prisma.$SyncLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SyncLogs.
     * @param {SyncLogCreateManyArgs} args - Arguments to create many SyncLogs.
     * @example
     * // Create many SyncLogs
     * const syncLog = await prisma.syncLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SyncLogCreateManyArgs>(args?: SelectSubset<T, SyncLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SyncLogs and returns the data saved in the database.
     * @param {SyncLogCreateManyAndReturnArgs} args - Arguments to create many SyncLogs.
     * @example
     * // Create many SyncLogs
     * const syncLog = await prisma.syncLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SyncLogs and only return the `id`
     * const syncLogWithIdOnly = await prisma.syncLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SyncLogCreateManyAndReturnArgs>(args?: SelectSubset<T, SyncLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SyncLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SyncLog.
     * @param {SyncLogDeleteArgs} args - Arguments to delete one SyncLog.
     * @example
     * // Delete one SyncLog
     * const SyncLog = await prisma.syncLog.delete({
     *   where: {
     *     // ... filter to delete one SyncLog
     *   }
     * })
     * 
     */
    delete<T extends SyncLogDeleteArgs>(args: SelectSubset<T, SyncLogDeleteArgs<ExtArgs>>): Prisma__SyncLogClient<$Result.GetResult<Prisma.$SyncLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SyncLog.
     * @param {SyncLogUpdateArgs} args - Arguments to update one SyncLog.
     * @example
     * // Update one SyncLog
     * const syncLog = await prisma.syncLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SyncLogUpdateArgs>(args: SelectSubset<T, SyncLogUpdateArgs<ExtArgs>>): Prisma__SyncLogClient<$Result.GetResult<Prisma.$SyncLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SyncLogs.
     * @param {SyncLogDeleteManyArgs} args - Arguments to filter SyncLogs to delete.
     * @example
     * // Delete a few SyncLogs
     * const { count } = await prisma.syncLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SyncLogDeleteManyArgs>(args?: SelectSubset<T, SyncLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SyncLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SyncLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SyncLogs
     * const syncLog = await prisma.syncLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SyncLogUpdateManyArgs>(args: SelectSubset<T, SyncLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SyncLogs and returns the data updated in the database.
     * @param {SyncLogUpdateManyAndReturnArgs} args - Arguments to update many SyncLogs.
     * @example
     * // Update many SyncLogs
     * const syncLog = await prisma.syncLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SyncLogs and only return the `id`
     * const syncLogWithIdOnly = await prisma.syncLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SyncLogUpdateManyAndReturnArgs>(args: SelectSubset<T, SyncLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SyncLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SyncLog.
     * @param {SyncLogUpsertArgs} args - Arguments to update or create a SyncLog.
     * @example
     * // Update or create a SyncLog
     * const syncLog = await prisma.syncLog.upsert({
     *   create: {
     *     // ... data to create a SyncLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SyncLog we want to update
     *   }
     * })
     */
    upsert<T extends SyncLogUpsertArgs>(args: SelectSubset<T, SyncLogUpsertArgs<ExtArgs>>): Prisma__SyncLogClient<$Result.GetResult<Prisma.$SyncLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SyncLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SyncLogCountArgs} args - Arguments to filter SyncLogs to count.
     * @example
     * // Count the number of SyncLogs
     * const count = await prisma.syncLog.count({
     *   where: {
     *     // ... the filter for the SyncLogs we want to count
     *   }
     * })
    **/
    count<T extends SyncLogCountArgs>(
      args?: Subset<T, SyncLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SyncLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SyncLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SyncLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SyncLogAggregateArgs>(args: Subset<T, SyncLogAggregateArgs>): Prisma.PrismaPromise<GetSyncLogAggregateType<T>>

    /**
     * Group by SyncLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SyncLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SyncLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SyncLogGroupByArgs['orderBy'] }
        : { orderBy?: SyncLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SyncLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSyncLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SyncLog model
   */
  readonly fields: SyncLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SyncLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SyncLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SyncLog model
   */
  interface SyncLogFieldRefs {
    readonly id: FieldRef<"SyncLog", 'String'>
    readonly endpoint: FieldRef<"SyncLog", 'String'>
    readonly statusCode: FieldRef<"SyncLog", 'Int'>
    readonly summary: FieldRef<"SyncLog", 'String'>
    readonly createdAt: FieldRef<"SyncLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SyncLog findUnique
   */
  export type SyncLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
    /**
     * Filter, which SyncLog to fetch.
     */
    where: SyncLogWhereUniqueInput
  }

  /**
   * SyncLog findUniqueOrThrow
   */
  export type SyncLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
    /**
     * Filter, which SyncLog to fetch.
     */
    where: SyncLogWhereUniqueInput
  }

  /**
   * SyncLog findFirst
   */
  export type SyncLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
    /**
     * Filter, which SyncLog to fetch.
     */
    where?: SyncLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SyncLogs to fetch.
     */
    orderBy?: SyncLogOrderByWithRelationInput | SyncLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SyncLogs.
     */
    cursor?: SyncLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SyncLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SyncLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SyncLogs.
     */
    distinct?: SyncLogScalarFieldEnum | SyncLogScalarFieldEnum[]
  }

  /**
   * SyncLog findFirstOrThrow
   */
  export type SyncLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
    /**
     * Filter, which SyncLog to fetch.
     */
    where?: SyncLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SyncLogs to fetch.
     */
    orderBy?: SyncLogOrderByWithRelationInput | SyncLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SyncLogs.
     */
    cursor?: SyncLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SyncLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SyncLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SyncLogs.
     */
    distinct?: SyncLogScalarFieldEnum | SyncLogScalarFieldEnum[]
  }

  /**
   * SyncLog findMany
   */
  export type SyncLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
    /**
     * Filter, which SyncLogs to fetch.
     */
    where?: SyncLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SyncLogs to fetch.
     */
    orderBy?: SyncLogOrderByWithRelationInput | SyncLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SyncLogs.
     */
    cursor?: SyncLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SyncLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SyncLogs.
     */
    skip?: number
    distinct?: SyncLogScalarFieldEnum | SyncLogScalarFieldEnum[]
  }

  /**
   * SyncLog create
   */
  export type SyncLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
    /**
     * The data needed to create a SyncLog.
     */
    data: XOR<SyncLogCreateInput, SyncLogUncheckedCreateInput>
  }

  /**
   * SyncLog createMany
   */
  export type SyncLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SyncLogs.
     */
    data: SyncLogCreateManyInput | SyncLogCreateManyInput[]
  }

  /**
   * SyncLog createManyAndReturn
   */
  export type SyncLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
    /**
     * The data used to create many SyncLogs.
     */
    data: SyncLogCreateManyInput | SyncLogCreateManyInput[]
  }

  /**
   * SyncLog update
   */
  export type SyncLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
    /**
     * The data needed to update a SyncLog.
     */
    data: XOR<SyncLogUpdateInput, SyncLogUncheckedUpdateInput>
    /**
     * Choose, which SyncLog to update.
     */
    where: SyncLogWhereUniqueInput
  }

  /**
   * SyncLog updateMany
   */
  export type SyncLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SyncLogs.
     */
    data: XOR<SyncLogUpdateManyMutationInput, SyncLogUncheckedUpdateManyInput>
    /**
     * Filter which SyncLogs to update
     */
    where?: SyncLogWhereInput
    /**
     * Limit how many SyncLogs to update.
     */
    limit?: number
  }

  /**
   * SyncLog updateManyAndReturn
   */
  export type SyncLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
    /**
     * The data used to update SyncLogs.
     */
    data: XOR<SyncLogUpdateManyMutationInput, SyncLogUncheckedUpdateManyInput>
    /**
     * Filter which SyncLogs to update
     */
    where?: SyncLogWhereInput
    /**
     * Limit how many SyncLogs to update.
     */
    limit?: number
  }

  /**
   * SyncLog upsert
   */
  export type SyncLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
    /**
     * The filter to search for the SyncLog to update in case it exists.
     */
    where: SyncLogWhereUniqueInput
    /**
     * In case the SyncLog found by the `where` argument doesn't exist, create a new SyncLog with this data.
     */
    create: XOR<SyncLogCreateInput, SyncLogUncheckedCreateInput>
    /**
     * In case the SyncLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SyncLogUpdateInput, SyncLogUncheckedUpdateInput>
  }

  /**
   * SyncLog delete
   */
  export type SyncLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
    /**
     * Filter which SyncLog to delete.
     */
    where: SyncLogWhereUniqueInput
  }

  /**
   * SyncLog deleteMany
   */
  export type SyncLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SyncLogs to delete
     */
    where?: SyncLogWhereInput
    /**
     * Limit how many SyncLogs to delete.
     */
    limit?: number
  }

  /**
   * SyncLog without action
   */
  export type SyncLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SyncLog
     */
    select?: SyncLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SyncLog
     */
    omit?: SyncLogOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const OwnerProfileScalarFieldEnum: {
    id: 'id',
    passwordHash: 'passwordHash',
    name: 'name',
    githubUsername: 'githubUsername',
    major: 'major',
    campus: 'campus',
    bio: 'bio',
    status: 'status',
    photoUrl: 'photoUrl',
    lightAlterPhotoUrl: 'lightAlterPhotoUrl',
    darkAlterPhotoUrl: 'darkAlterPhotoUrl',
    birthDate: 'birthDate',
    phone: 'phone',
    address: 'address',
    personalEmail: 'personalEmail',
    cvAccessCodeHash: 'cvAccessCodeHash',
    lastSyncedAt: 'lastSyncedAt',
    updatedAt: 'updatedAt'
  };

  export type OwnerProfileScalarFieldEnum = (typeof OwnerProfileScalarFieldEnum)[keyof typeof OwnerProfileScalarFieldEnum]


  export const MateriScalarFieldEnum: {
    id: 'id',
    name: 'name',
    slug: 'slug',
    description: 'description',
    logoUrl: 'logoUrl',
    percent: 'percent',
    sessions: 'sessions',
    lastDelta: 'lastDelta',
    level: 'level',
    showOnPortfolio: 'showOnPortfolio',
    weakPointsJson: 'weakPointsJson',
    nextReviewAt: 'nextReviewAt',
    reviewIntervalDays: 'reviewIntervalDays',
    order: 'order',
    updatedAt: 'updatedAt',
    createdAt: 'createdAt'
  };

  export type MateriScalarFieldEnum = (typeof MateriScalarFieldEnum)[keyof typeof MateriScalarFieldEnum]


  export const StudySessionScalarFieldEnum: {
    id: 'id',
    materiId: 'materiId',
    videoUrl: 'videoUrl',
    videoTitle: 'videoTitle',
    platform: 'platform',
    difficulty: 'difficulty',
    topicMixJson: 'topicMixJson',
    score: 'score',
    delta: 'delta',
    reason: 'reason',
    feedbackJson: 'feedbackJson',
    createdAt: 'createdAt'
  };

  export type StudySessionScalarFieldEnum = (typeof StudySessionScalarFieldEnum)[keyof typeof StudySessionScalarFieldEnum]


  export const SocialAccountScalarFieldEnum: {
    id: 'id',
    platform: 'platform',
    label: 'label',
    url: 'url',
    order: 'order'
  };

  export type SocialAccountScalarFieldEnum = (typeof SocialAccountScalarFieldEnum)[keyof typeof SocialAccountScalarFieldEnum]


  export const ExperienceItemScalarFieldEnum: {
    id: 'id',
    role: 'role',
    company: 'company',
    type: 'type',
    start: 'start',
    end: 'end',
    description: 'description',
    order: 'order'
  };

  export type ExperienceItemScalarFieldEnum = (typeof ExperienceItemScalarFieldEnum)[keyof typeof ExperienceItemScalarFieldEnum]


  export const DiscoveryItemScalarFieldEnum: {
    id: 'id',
    kind: 'kind',
    title: 'title',
    url: 'url',
    platform: 'platform',
    materiTag: 'materiTag',
    metaJson: 'metaJson',
    scheduledLabel: 'scheduledLabel',
    createdAt: 'createdAt'
  };

  export type DiscoveryItemScalarFieldEnum = (typeof DiscoveryItemScalarFieldEnum)[keyof typeof DiscoveryItemScalarFieldEnum]


  export const GeneralThreadScalarFieldEnum: {
    id: 'id',
    title: 'title',
    updatedAt: 'updatedAt',
    createdAt: 'createdAt'
  };

  export type GeneralThreadScalarFieldEnum = (typeof GeneralThreadScalarFieldEnum)[keyof typeof GeneralThreadScalarFieldEnum]


  export const GeneralMessageScalarFieldEnum: {
    id: 'id',
    threadId: 'threadId',
    role: 'role',
    content: 'content',
    createdAt: 'createdAt'
  };

  export type GeneralMessageScalarFieldEnum = (typeof GeneralMessageScalarFieldEnum)[keyof typeof GeneralMessageScalarFieldEnum]


  export const SyncLogScalarFieldEnum: {
    id: 'id',
    endpoint: 'endpoint',
    statusCode: 'statusCode',
    summary: 'summary',
    createdAt: 'createdAt'
  };

  export type SyncLogScalarFieldEnum = (typeof SyncLogScalarFieldEnum)[keyof typeof SyncLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    
  /**
   * Deep Input Types
   */


  export type OwnerProfileWhereInput = {
    AND?: OwnerProfileWhereInput | OwnerProfileWhereInput[]
    OR?: OwnerProfileWhereInput[]
    NOT?: OwnerProfileWhereInput | OwnerProfileWhereInput[]
    id?: IntFilter<"OwnerProfile"> | number
    passwordHash?: StringFilter<"OwnerProfile"> | string
    name?: StringFilter<"OwnerProfile"> | string
    githubUsername?: StringFilter<"OwnerProfile"> | string
    major?: StringFilter<"OwnerProfile"> | string
    campus?: StringFilter<"OwnerProfile"> | string
    bio?: StringFilter<"OwnerProfile"> | string
    status?: StringFilter<"OwnerProfile"> | string
    photoUrl?: StringNullableFilter<"OwnerProfile"> | string | null
    lightAlterPhotoUrl?: StringNullableFilter<"OwnerProfile"> | string | null
    darkAlterPhotoUrl?: StringNullableFilter<"OwnerProfile"> | string | null
    birthDate?: StringFilter<"OwnerProfile"> | string
    phone?: StringFilter<"OwnerProfile"> | string
    address?: StringFilter<"OwnerProfile"> | string
    personalEmail?: StringFilter<"OwnerProfile"> | string
    cvAccessCodeHash?: StringFilter<"OwnerProfile"> | string
    lastSyncedAt?: DateTimeNullableFilter<"OwnerProfile"> | Date | string | null
    updatedAt?: DateTimeFilter<"OwnerProfile"> | Date | string
  }

  export type OwnerProfileOrderByWithRelationInput = {
    id?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    githubUsername?: SortOrder
    major?: SortOrder
    campus?: SortOrder
    bio?: SortOrder
    status?: SortOrder
    photoUrl?: SortOrderInput | SortOrder
    lightAlterPhotoUrl?: SortOrderInput | SortOrder
    darkAlterPhotoUrl?: SortOrderInput | SortOrder
    birthDate?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    personalEmail?: SortOrder
    cvAccessCodeHash?: SortOrder
    lastSyncedAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
  }

  export type OwnerProfileWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: OwnerProfileWhereInput | OwnerProfileWhereInput[]
    OR?: OwnerProfileWhereInput[]
    NOT?: OwnerProfileWhereInput | OwnerProfileWhereInput[]
    passwordHash?: StringFilter<"OwnerProfile"> | string
    name?: StringFilter<"OwnerProfile"> | string
    githubUsername?: StringFilter<"OwnerProfile"> | string
    major?: StringFilter<"OwnerProfile"> | string
    campus?: StringFilter<"OwnerProfile"> | string
    bio?: StringFilter<"OwnerProfile"> | string
    status?: StringFilter<"OwnerProfile"> | string
    photoUrl?: StringNullableFilter<"OwnerProfile"> | string | null
    lightAlterPhotoUrl?: StringNullableFilter<"OwnerProfile"> | string | null
    darkAlterPhotoUrl?: StringNullableFilter<"OwnerProfile"> | string | null
    birthDate?: StringFilter<"OwnerProfile"> | string
    phone?: StringFilter<"OwnerProfile"> | string
    address?: StringFilter<"OwnerProfile"> | string
    personalEmail?: StringFilter<"OwnerProfile"> | string
    cvAccessCodeHash?: StringFilter<"OwnerProfile"> | string
    lastSyncedAt?: DateTimeNullableFilter<"OwnerProfile"> | Date | string | null
    updatedAt?: DateTimeFilter<"OwnerProfile"> | Date | string
  }, "id">

  export type OwnerProfileOrderByWithAggregationInput = {
    id?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    githubUsername?: SortOrder
    major?: SortOrder
    campus?: SortOrder
    bio?: SortOrder
    status?: SortOrder
    photoUrl?: SortOrderInput | SortOrder
    lightAlterPhotoUrl?: SortOrderInput | SortOrder
    darkAlterPhotoUrl?: SortOrderInput | SortOrder
    birthDate?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    personalEmail?: SortOrder
    cvAccessCodeHash?: SortOrder
    lastSyncedAt?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: OwnerProfileCountOrderByAggregateInput
    _avg?: OwnerProfileAvgOrderByAggregateInput
    _max?: OwnerProfileMaxOrderByAggregateInput
    _min?: OwnerProfileMinOrderByAggregateInput
    _sum?: OwnerProfileSumOrderByAggregateInput
  }

  export type OwnerProfileScalarWhereWithAggregatesInput = {
    AND?: OwnerProfileScalarWhereWithAggregatesInput | OwnerProfileScalarWhereWithAggregatesInput[]
    OR?: OwnerProfileScalarWhereWithAggregatesInput[]
    NOT?: OwnerProfileScalarWhereWithAggregatesInput | OwnerProfileScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"OwnerProfile"> | number
    passwordHash?: StringWithAggregatesFilter<"OwnerProfile"> | string
    name?: StringWithAggregatesFilter<"OwnerProfile"> | string
    githubUsername?: StringWithAggregatesFilter<"OwnerProfile"> | string
    major?: StringWithAggregatesFilter<"OwnerProfile"> | string
    campus?: StringWithAggregatesFilter<"OwnerProfile"> | string
    bio?: StringWithAggregatesFilter<"OwnerProfile"> | string
    status?: StringWithAggregatesFilter<"OwnerProfile"> | string
    photoUrl?: StringNullableWithAggregatesFilter<"OwnerProfile"> | string | null
    lightAlterPhotoUrl?: StringNullableWithAggregatesFilter<"OwnerProfile"> | string | null
    darkAlterPhotoUrl?: StringNullableWithAggregatesFilter<"OwnerProfile"> | string | null
    birthDate?: StringWithAggregatesFilter<"OwnerProfile"> | string
    phone?: StringWithAggregatesFilter<"OwnerProfile"> | string
    address?: StringWithAggregatesFilter<"OwnerProfile"> | string
    personalEmail?: StringWithAggregatesFilter<"OwnerProfile"> | string
    cvAccessCodeHash?: StringWithAggregatesFilter<"OwnerProfile"> | string
    lastSyncedAt?: DateTimeNullableWithAggregatesFilter<"OwnerProfile"> | Date | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"OwnerProfile"> | Date | string
  }

  export type MateriWhereInput = {
    AND?: MateriWhereInput | MateriWhereInput[]
    OR?: MateriWhereInput[]
    NOT?: MateriWhereInput | MateriWhereInput[]
    id?: StringFilter<"Materi"> | string
    name?: StringFilter<"Materi"> | string
    slug?: StringFilter<"Materi"> | string
    description?: StringFilter<"Materi"> | string
    logoUrl?: StringNullableFilter<"Materi"> | string | null
    percent?: FloatFilter<"Materi"> | number
    sessions?: IntFilter<"Materi"> | number
    lastDelta?: FloatFilter<"Materi"> | number
    level?: StringFilter<"Materi"> | string
    showOnPortfolio?: BoolFilter<"Materi"> | boolean
    weakPointsJson?: StringFilter<"Materi"> | string
    nextReviewAt?: DateTimeNullableFilter<"Materi"> | Date | string | null
    reviewIntervalDays?: IntFilter<"Materi"> | number
    order?: IntFilter<"Materi"> | number
    updatedAt?: DateTimeFilter<"Materi"> | Date | string
    createdAt?: DateTimeFilter<"Materi"> | Date | string
    studySessions?: StudySessionListRelationFilter
  }

  export type MateriOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    logoUrl?: SortOrderInput | SortOrder
    percent?: SortOrder
    sessions?: SortOrder
    lastDelta?: SortOrder
    level?: SortOrder
    showOnPortfolio?: SortOrder
    weakPointsJson?: SortOrder
    nextReviewAt?: SortOrderInput | SortOrder
    reviewIntervalDays?: SortOrder
    order?: SortOrder
    updatedAt?: SortOrder
    createdAt?: SortOrder
    studySessions?: StudySessionOrderByRelationAggregateInput
  }

  export type MateriWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: MateriWhereInput | MateriWhereInput[]
    OR?: MateriWhereInput[]
    NOT?: MateriWhereInput | MateriWhereInput[]
    name?: StringFilter<"Materi"> | string
    description?: StringFilter<"Materi"> | string
    logoUrl?: StringNullableFilter<"Materi"> | string | null
    percent?: FloatFilter<"Materi"> | number
    sessions?: IntFilter<"Materi"> | number
    lastDelta?: FloatFilter<"Materi"> | number
    level?: StringFilter<"Materi"> | string
    showOnPortfolio?: BoolFilter<"Materi"> | boolean
    weakPointsJson?: StringFilter<"Materi"> | string
    nextReviewAt?: DateTimeNullableFilter<"Materi"> | Date | string | null
    reviewIntervalDays?: IntFilter<"Materi"> | number
    order?: IntFilter<"Materi"> | number
    updatedAt?: DateTimeFilter<"Materi"> | Date | string
    createdAt?: DateTimeFilter<"Materi"> | Date | string
    studySessions?: StudySessionListRelationFilter
  }, "id" | "slug">

  export type MateriOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    logoUrl?: SortOrderInput | SortOrder
    percent?: SortOrder
    sessions?: SortOrder
    lastDelta?: SortOrder
    level?: SortOrder
    showOnPortfolio?: SortOrder
    weakPointsJson?: SortOrder
    nextReviewAt?: SortOrderInput | SortOrder
    reviewIntervalDays?: SortOrder
    order?: SortOrder
    updatedAt?: SortOrder
    createdAt?: SortOrder
    _count?: MateriCountOrderByAggregateInput
    _avg?: MateriAvgOrderByAggregateInput
    _max?: MateriMaxOrderByAggregateInput
    _min?: MateriMinOrderByAggregateInput
    _sum?: MateriSumOrderByAggregateInput
  }

  export type MateriScalarWhereWithAggregatesInput = {
    AND?: MateriScalarWhereWithAggregatesInput | MateriScalarWhereWithAggregatesInput[]
    OR?: MateriScalarWhereWithAggregatesInput[]
    NOT?: MateriScalarWhereWithAggregatesInput | MateriScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Materi"> | string
    name?: StringWithAggregatesFilter<"Materi"> | string
    slug?: StringWithAggregatesFilter<"Materi"> | string
    description?: StringWithAggregatesFilter<"Materi"> | string
    logoUrl?: StringNullableWithAggregatesFilter<"Materi"> | string | null
    percent?: FloatWithAggregatesFilter<"Materi"> | number
    sessions?: IntWithAggregatesFilter<"Materi"> | number
    lastDelta?: FloatWithAggregatesFilter<"Materi"> | number
    level?: StringWithAggregatesFilter<"Materi"> | string
    showOnPortfolio?: BoolWithAggregatesFilter<"Materi"> | boolean
    weakPointsJson?: StringWithAggregatesFilter<"Materi"> | string
    nextReviewAt?: DateTimeNullableWithAggregatesFilter<"Materi"> | Date | string | null
    reviewIntervalDays?: IntWithAggregatesFilter<"Materi"> | number
    order?: IntWithAggregatesFilter<"Materi"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"Materi"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Materi"> | Date | string
  }

  export type StudySessionWhereInput = {
    AND?: StudySessionWhereInput | StudySessionWhereInput[]
    OR?: StudySessionWhereInput[]
    NOT?: StudySessionWhereInput | StudySessionWhereInput[]
    id?: StringFilter<"StudySession"> | string
    materiId?: StringFilter<"StudySession"> | string
    videoUrl?: StringFilter<"StudySession"> | string
    videoTitle?: StringFilter<"StudySession"> | string
    platform?: StringFilter<"StudySession"> | string
    difficulty?: StringFilter<"StudySession"> | string
    topicMixJson?: StringFilter<"StudySession"> | string
    score?: IntFilter<"StudySession"> | number
    delta?: FloatFilter<"StudySession"> | number
    reason?: StringFilter<"StudySession"> | string
    feedbackJson?: StringFilter<"StudySession"> | string
    createdAt?: DateTimeFilter<"StudySession"> | Date | string
    materi?: XOR<MateriScalarRelationFilter, MateriWhereInput>
  }

  export type StudySessionOrderByWithRelationInput = {
    id?: SortOrder
    materiId?: SortOrder
    videoUrl?: SortOrder
    videoTitle?: SortOrder
    platform?: SortOrder
    difficulty?: SortOrder
    topicMixJson?: SortOrder
    score?: SortOrder
    delta?: SortOrder
    reason?: SortOrder
    feedbackJson?: SortOrder
    createdAt?: SortOrder
    materi?: MateriOrderByWithRelationInput
  }

  export type StudySessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: StudySessionWhereInput | StudySessionWhereInput[]
    OR?: StudySessionWhereInput[]
    NOT?: StudySessionWhereInput | StudySessionWhereInput[]
    materiId?: StringFilter<"StudySession"> | string
    videoUrl?: StringFilter<"StudySession"> | string
    videoTitle?: StringFilter<"StudySession"> | string
    platform?: StringFilter<"StudySession"> | string
    difficulty?: StringFilter<"StudySession"> | string
    topicMixJson?: StringFilter<"StudySession"> | string
    score?: IntFilter<"StudySession"> | number
    delta?: FloatFilter<"StudySession"> | number
    reason?: StringFilter<"StudySession"> | string
    feedbackJson?: StringFilter<"StudySession"> | string
    createdAt?: DateTimeFilter<"StudySession"> | Date | string
    materi?: XOR<MateriScalarRelationFilter, MateriWhereInput>
  }, "id">

  export type StudySessionOrderByWithAggregationInput = {
    id?: SortOrder
    materiId?: SortOrder
    videoUrl?: SortOrder
    videoTitle?: SortOrder
    platform?: SortOrder
    difficulty?: SortOrder
    topicMixJson?: SortOrder
    score?: SortOrder
    delta?: SortOrder
    reason?: SortOrder
    feedbackJson?: SortOrder
    createdAt?: SortOrder
    _count?: StudySessionCountOrderByAggregateInput
    _avg?: StudySessionAvgOrderByAggregateInput
    _max?: StudySessionMaxOrderByAggregateInput
    _min?: StudySessionMinOrderByAggregateInput
    _sum?: StudySessionSumOrderByAggregateInput
  }

  export type StudySessionScalarWhereWithAggregatesInput = {
    AND?: StudySessionScalarWhereWithAggregatesInput | StudySessionScalarWhereWithAggregatesInput[]
    OR?: StudySessionScalarWhereWithAggregatesInput[]
    NOT?: StudySessionScalarWhereWithAggregatesInput | StudySessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"StudySession"> | string
    materiId?: StringWithAggregatesFilter<"StudySession"> | string
    videoUrl?: StringWithAggregatesFilter<"StudySession"> | string
    videoTitle?: StringWithAggregatesFilter<"StudySession"> | string
    platform?: StringWithAggregatesFilter<"StudySession"> | string
    difficulty?: StringWithAggregatesFilter<"StudySession"> | string
    topicMixJson?: StringWithAggregatesFilter<"StudySession"> | string
    score?: IntWithAggregatesFilter<"StudySession"> | number
    delta?: FloatWithAggregatesFilter<"StudySession"> | number
    reason?: StringWithAggregatesFilter<"StudySession"> | string
    feedbackJson?: StringWithAggregatesFilter<"StudySession"> | string
    createdAt?: DateTimeWithAggregatesFilter<"StudySession"> | Date | string
  }

  export type SocialAccountWhereInput = {
    AND?: SocialAccountWhereInput | SocialAccountWhereInput[]
    OR?: SocialAccountWhereInput[]
    NOT?: SocialAccountWhereInput | SocialAccountWhereInput[]
    id?: StringFilter<"SocialAccount"> | string
    platform?: StringFilter<"SocialAccount"> | string
    label?: StringFilter<"SocialAccount"> | string
    url?: StringFilter<"SocialAccount"> | string
    order?: IntFilter<"SocialAccount"> | number
  }

  export type SocialAccountOrderByWithRelationInput = {
    id?: SortOrder
    platform?: SortOrder
    label?: SortOrder
    url?: SortOrder
    order?: SortOrder
  }

  export type SocialAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SocialAccountWhereInput | SocialAccountWhereInput[]
    OR?: SocialAccountWhereInput[]
    NOT?: SocialAccountWhereInput | SocialAccountWhereInput[]
    platform?: StringFilter<"SocialAccount"> | string
    label?: StringFilter<"SocialAccount"> | string
    url?: StringFilter<"SocialAccount"> | string
    order?: IntFilter<"SocialAccount"> | number
  }, "id">

  export type SocialAccountOrderByWithAggregationInput = {
    id?: SortOrder
    platform?: SortOrder
    label?: SortOrder
    url?: SortOrder
    order?: SortOrder
    _count?: SocialAccountCountOrderByAggregateInput
    _avg?: SocialAccountAvgOrderByAggregateInput
    _max?: SocialAccountMaxOrderByAggregateInput
    _min?: SocialAccountMinOrderByAggregateInput
    _sum?: SocialAccountSumOrderByAggregateInput
  }

  export type SocialAccountScalarWhereWithAggregatesInput = {
    AND?: SocialAccountScalarWhereWithAggregatesInput | SocialAccountScalarWhereWithAggregatesInput[]
    OR?: SocialAccountScalarWhereWithAggregatesInput[]
    NOT?: SocialAccountScalarWhereWithAggregatesInput | SocialAccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SocialAccount"> | string
    platform?: StringWithAggregatesFilter<"SocialAccount"> | string
    label?: StringWithAggregatesFilter<"SocialAccount"> | string
    url?: StringWithAggregatesFilter<"SocialAccount"> | string
    order?: IntWithAggregatesFilter<"SocialAccount"> | number
  }

  export type ExperienceItemWhereInput = {
    AND?: ExperienceItemWhereInput | ExperienceItemWhereInput[]
    OR?: ExperienceItemWhereInput[]
    NOT?: ExperienceItemWhereInput | ExperienceItemWhereInput[]
    id?: StringFilter<"ExperienceItem"> | string
    role?: StringFilter<"ExperienceItem"> | string
    company?: StringFilter<"ExperienceItem"> | string
    type?: StringFilter<"ExperienceItem"> | string
    start?: StringFilter<"ExperienceItem"> | string
    end?: StringNullableFilter<"ExperienceItem"> | string | null
    description?: StringFilter<"ExperienceItem"> | string
    order?: IntFilter<"ExperienceItem"> | number
  }

  export type ExperienceItemOrderByWithRelationInput = {
    id?: SortOrder
    role?: SortOrder
    company?: SortOrder
    type?: SortOrder
    start?: SortOrder
    end?: SortOrderInput | SortOrder
    description?: SortOrder
    order?: SortOrder
  }

  export type ExperienceItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ExperienceItemWhereInput | ExperienceItemWhereInput[]
    OR?: ExperienceItemWhereInput[]
    NOT?: ExperienceItemWhereInput | ExperienceItemWhereInput[]
    role?: StringFilter<"ExperienceItem"> | string
    company?: StringFilter<"ExperienceItem"> | string
    type?: StringFilter<"ExperienceItem"> | string
    start?: StringFilter<"ExperienceItem"> | string
    end?: StringNullableFilter<"ExperienceItem"> | string | null
    description?: StringFilter<"ExperienceItem"> | string
    order?: IntFilter<"ExperienceItem"> | number
  }, "id">

  export type ExperienceItemOrderByWithAggregationInput = {
    id?: SortOrder
    role?: SortOrder
    company?: SortOrder
    type?: SortOrder
    start?: SortOrder
    end?: SortOrderInput | SortOrder
    description?: SortOrder
    order?: SortOrder
    _count?: ExperienceItemCountOrderByAggregateInput
    _avg?: ExperienceItemAvgOrderByAggregateInput
    _max?: ExperienceItemMaxOrderByAggregateInput
    _min?: ExperienceItemMinOrderByAggregateInput
    _sum?: ExperienceItemSumOrderByAggregateInput
  }

  export type ExperienceItemScalarWhereWithAggregatesInput = {
    AND?: ExperienceItemScalarWhereWithAggregatesInput | ExperienceItemScalarWhereWithAggregatesInput[]
    OR?: ExperienceItemScalarWhereWithAggregatesInput[]
    NOT?: ExperienceItemScalarWhereWithAggregatesInput | ExperienceItemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ExperienceItem"> | string
    role?: StringWithAggregatesFilter<"ExperienceItem"> | string
    company?: StringWithAggregatesFilter<"ExperienceItem"> | string
    type?: StringWithAggregatesFilter<"ExperienceItem"> | string
    start?: StringWithAggregatesFilter<"ExperienceItem"> | string
    end?: StringNullableWithAggregatesFilter<"ExperienceItem"> | string | null
    description?: StringWithAggregatesFilter<"ExperienceItem"> | string
    order?: IntWithAggregatesFilter<"ExperienceItem"> | number
  }

  export type DiscoveryItemWhereInput = {
    AND?: DiscoveryItemWhereInput | DiscoveryItemWhereInput[]
    OR?: DiscoveryItemWhereInput[]
    NOT?: DiscoveryItemWhereInput | DiscoveryItemWhereInput[]
    id?: StringFilter<"DiscoveryItem"> | string
    kind?: StringFilter<"DiscoveryItem"> | string
    title?: StringFilter<"DiscoveryItem"> | string
    url?: StringFilter<"DiscoveryItem"> | string
    platform?: StringFilter<"DiscoveryItem"> | string
    materiTag?: StringFilter<"DiscoveryItem"> | string
    metaJson?: StringFilter<"DiscoveryItem"> | string
    scheduledLabel?: StringFilter<"DiscoveryItem"> | string
    createdAt?: DateTimeFilter<"DiscoveryItem"> | Date | string
  }

  export type DiscoveryItemOrderByWithRelationInput = {
    id?: SortOrder
    kind?: SortOrder
    title?: SortOrder
    url?: SortOrder
    platform?: SortOrder
    materiTag?: SortOrder
    metaJson?: SortOrder
    scheduledLabel?: SortOrder
    createdAt?: SortOrder
  }

  export type DiscoveryItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DiscoveryItemWhereInput | DiscoveryItemWhereInput[]
    OR?: DiscoveryItemWhereInput[]
    NOT?: DiscoveryItemWhereInput | DiscoveryItemWhereInput[]
    kind?: StringFilter<"DiscoveryItem"> | string
    title?: StringFilter<"DiscoveryItem"> | string
    url?: StringFilter<"DiscoveryItem"> | string
    platform?: StringFilter<"DiscoveryItem"> | string
    materiTag?: StringFilter<"DiscoveryItem"> | string
    metaJson?: StringFilter<"DiscoveryItem"> | string
    scheduledLabel?: StringFilter<"DiscoveryItem"> | string
    createdAt?: DateTimeFilter<"DiscoveryItem"> | Date | string
  }, "id">

  export type DiscoveryItemOrderByWithAggregationInput = {
    id?: SortOrder
    kind?: SortOrder
    title?: SortOrder
    url?: SortOrder
    platform?: SortOrder
    materiTag?: SortOrder
    metaJson?: SortOrder
    scheduledLabel?: SortOrder
    createdAt?: SortOrder
    _count?: DiscoveryItemCountOrderByAggregateInput
    _max?: DiscoveryItemMaxOrderByAggregateInput
    _min?: DiscoveryItemMinOrderByAggregateInput
  }

  export type DiscoveryItemScalarWhereWithAggregatesInput = {
    AND?: DiscoveryItemScalarWhereWithAggregatesInput | DiscoveryItemScalarWhereWithAggregatesInput[]
    OR?: DiscoveryItemScalarWhereWithAggregatesInput[]
    NOT?: DiscoveryItemScalarWhereWithAggregatesInput | DiscoveryItemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DiscoveryItem"> | string
    kind?: StringWithAggregatesFilter<"DiscoveryItem"> | string
    title?: StringWithAggregatesFilter<"DiscoveryItem"> | string
    url?: StringWithAggregatesFilter<"DiscoveryItem"> | string
    platform?: StringWithAggregatesFilter<"DiscoveryItem"> | string
    materiTag?: StringWithAggregatesFilter<"DiscoveryItem"> | string
    metaJson?: StringWithAggregatesFilter<"DiscoveryItem"> | string
    scheduledLabel?: StringWithAggregatesFilter<"DiscoveryItem"> | string
    createdAt?: DateTimeWithAggregatesFilter<"DiscoveryItem"> | Date | string
  }

  export type GeneralThreadWhereInput = {
    AND?: GeneralThreadWhereInput | GeneralThreadWhereInput[]
    OR?: GeneralThreadWhereInput[]
    NOT?: GeneralThreadWhereInput | GeneralThreadWhereInput[]
    id?: StringFilter<"GeneralThread"> | string
    title?: StringFilter<"GeneralThread"> | string
    updatedAt?: DateTimeFilter<"GeneralThread"> | Date | string
    createdAt?: DateTimeFilter<"GeneralThread"> | Date | string
    messages?: GeneralMessageListRelationFilter
  }

  export type GeneralThreadOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    updatedAt?: SortOrder
    createdAt?: SortOrder
    messages?: GeneralMessageOrderByRelationAggregateInput
  }

  export type GeneralThreadWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: GeneralThreadWhereInput | GeneralThreadWhereInput[]
    OR?: GeneralThreadWhereInput[]
    NOT?: GeneralThreadWhereInput | GeneralThreadWhereInput[]
    title?: StringFilter<"GeneralThread"> | string
    updatedAt?: DateTimeFilter<"GeneralThread"> | Date | string
    createdAt?: DateTimeFilter<"GeneralThread"> | Date | string
    messages?: GeneralMessageListRelationFilter
  }, "id">

  export type GeneralThreadOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    updatedAt?: SortOrder
    createdAt?: SortOrder
    _count?: GeneralThreadCountOrderByAggregateInput
    _max?: GeneralThreadMaxOrderByAggregateInput
    _min?: GeneralThreadMinOrderByAggregateInput
  }

  export type GeneralThreadScalarWhereWithAggregatesInput = {
    AND?: GeneralThreadScalarWhereWithAggregatesInput | GeneralThreadScalarWhereWithAggregatesInput[]
    OR?: GeneralThreadScalarWhereWithAggregatesInput[]
    NOT?: GeneralThreadScalarWhereWithAggregatesInput | GeneralThreadScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GeneralThread"> | string
    title?: StringWithAggregatesFilter<"GeneralThread"> | string
    updatedAt?: DateTimeWithAggregatesFilter<"GeneralThread"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"GeneralThread"> | Date | string
  }

  export type GeneralMessageWhereInput = {
    AND?: GeneralMessageWhereInput | GeneralMessageWhereInput[]
    OR?: GeneralMessageWhereInput[]
    NOT?: GeneralMessageWhereInput | GeneralMessageWhereInput[]
    id?: StringFilter<"GeneralMessage"> | string
    threadId?: StringFilter<"GeneralMessage"> | string
    role?: StringFilter<"GeneralMessage"> | string
    content?: StringFilter<"GeneralMessage"> | string
    createdAt?: DateTimeFilter<"GeneralMessage"> | Date | string
    thread?: XOR<GeneralThreadScalarRelationFilter, GeneralThreadWhereInput>
  }

  export type GeneralMessageOrderByWithRelationInput = {
    id?: SortOrder
    threadId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    thread?: GeneralThreadOrderByWithRelationInput
  }

  export type GeneralMessageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: GeneralMessageWhereInput | GeneralMessageWhereInput[]
    OR?: GeneralMessageWhereInput[]
    NOT?: GeneralMessageWhereInput | GeneralMessageWhereInput[]
    threadId?: StringFilter<"GeneralMessage"> | string
    role?: StringFilter<"GeneralMessage"> | string
    content?: StringFilter<"GeneralMessage"> | string
    createdAt?: DateTimeFilter<"GeneralMessage"> | Date | string
    thread?: XOR<GeneralThreadScalarRelationFilter, GeneralThreadWhereInput>
  }, "id">

  export type GeneralMessageOrderByWithAggregationInput = {
    id?: SortOrder
    threadId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    _count?: GeneralMessageCountOrderByAggregateInput
    _max?: GeneralMessageMaxOrderByAggregateInput
    _min?: GeneralMessageMinOrderByAggregateInput
  }

  export type GeneralMessageScalarWhereWithAggregatesInput = {
    AND?: GeneralMessageScalarWhereWithAggregatesInput | GeneralMessageScalarWhereWithAggregatesInput[]
    OR?: GeneralMessageScalarWhereWithAggregatesInput[]
    NOT?: GeneralMessageScalarWhereWithAggregatesInput | GeneralMessageScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GeneralMessage"> | string
    threadId?: StringWithAggregatesFilter<"GeneralMessage"> | string
    role?: StringWithAggregatesFilter<"GeneralMessage"> | string
    content?: StringWithAggregatesFilter<"GeneralMessage"> | string
    createdAt?: DateTimeWithAggregatesFilter<"GeneralMessage"> | Date | string
  }

  export type SyncLogWhereInput = {
    AND?: SyncLogWhereInput | SyncLogWhereInput[]
    OR?: SyncLogWhereInput[]
    NOT?: SyncLogWhereInput | SyncLogWhereInput[]
    id?: StringFilter<"SyncLog"> | string
    endpoint?: StringFilter<"SyncLog"> | string
    statusCode?: IntFilter<"SyncLog"> | number
    summary?: StringFilter<"SyncLog"> | string
    createdAt?: DateTimeFilter<"SyncLog"> | Date | string
  }

  export type SyncLogOrderByWithRelationInput = {
    id?: SortOrder
    endpoint?: SortOrder
    statusCode?: SortOrder
    summary?: SortOrder
    createdAt?: SortOrder
  }

  export type SyncLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SyncLogWhereInput | SyncLogWhereInput[]
    OR?: SyncLogWhereInput[]
    NOT?: SyncLogWhereInput | SyncLogWhereInput[]
    endpoint?: StringFilter<"SyncLog"> | string
    statusCode?: IntFilter<"SyncLog"> | number
    summary?: StringFilter<"SyncLog"> | string
    createdAt?: DateTimeFilter<"SyncLog"> | Date | string
  }, "id">

  export type SyncLogOrderByWithAggregationInput = {
    id?: SortOrder
    endpoint?: SortOrder
    statusCode?: SortOrder
    summary?: SortOrder
    createdAt?: SortOrder
    _count?: SyncLogCountOrderByAggregateInput
    _avg?: SyncLogAvgOrderByAggregateInput
    _max?: SyncLogMaxOrderByAggregateInput
    _min?: SyncLogMinOrderByAggregateInput
    _sum?: SyncLogSumOrderByAggregateInput
  }

  export type SyncLogScalarWhereWithAggregatesInput = {
    AND?: SyncLogScalarWhereWithAggregatesInput | SyncLogScalarWhereWithAggregatesInput[]
    OR?: SyncLogScalarWhereWithAggregatesInput[]
    NOT?: SyncLogScalarWhereWithAggregatesInput | SyncLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SyncLog"> | string
    endpoint?: StringWithAggregatesFilter<"SyncLog"> | string
    statusCode?: IntWithAggregatesFilter<"SyncLog"> | number
    summary?: StringWithAggregatesFilter<"SyncLog"> | string
    createdAt?: DateTimeWithAggregatesFilter<"SyncLog"> | Date | string
  }

  export type OwnerProfileCreateInput = {
    id?: number
    passwordHash: string
    name: string
    githubUsername?: string
    major?: string
    campus?: string
    bio?: string
    status?: string
    photoUrl?: string | null
    lightAlterPhotoUrl?: string | null
    darkAlterPhotoUrl?: string | null
    birthDate?: string
    phone?: string
    address?: string
    personalEmail?: string
    cvAccessCodeHash?: string
    lastSyncedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type OwnerProfileUncheckedCreateInput = {
    id?: number
    passwordHash: string
    name: string
    githubUsername?: string
    major?: string
    campus?: string
    bio?: string
    status?: string
    photoUrl?: string | null
    lightAlterPhotoUrl?: string | null
    darkAlterPhotoUrl?: string | null
    birthDate?: string
    phone?: string
    address?: string
    personalEmail?: string
    cvAccessCodeHash?: string
    lastSyncedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type OwnerProfileUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    githubUsername?: StringFieldUpdateOperationsInput | string
    major?: StringFieldUpdateOperationsInput | string
    campus?: StringFieldUpdateOperationsInput | string
    bio?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lightAlterPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    darkAlterPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    birthDate?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    personalEmail?: StringFieldUpdateOperationsInput | string
    cvAccessCodeHash?: StringFieldUpdateOperationsInput | string
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OwnerProfileUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    githubUsername?: StringFieldUpdateOperationsInput | string
    major?: StringFieldUpdateOperationsInput | string
    campus?: StringFieldUpdateOperationsInput | string
    bio?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lightAlterPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    darkAlterPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    birthDate?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    personalEmail?: StringFieldUpdateOperationsInput | string
    cvAccessCodeHash?: StringFieldUpdateOperationsInput | string
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OwnerProfileCreateManyInput = {
    id?: number
    passwordHash: string
    name: string
    githubUsername?: string
    major?: string
    campus?: string
    bio?: string
    status?: string
    photoUrl?: string | null
    lightAlterPhotoUrl?: string | null
    darkAlterPhotoUrl?: string | null
    birthDate?: string
    phone?: string
    address?: string
    personalEmail?: string
    cvAccessCodeHash?: string
    lastSyncedAt?: Date | string | null
    updatedAt?: Date | string
  }

  export type OwnerProfileUpdateManyMutationInput = {
    id?: IntFieldUpdateOperationsInput | number
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    githubUsername?: StringFieldUpdateOperationsInput | string
    major?: StringFieldUpdateOperationsInput | string
    campus?: StringFieldUpdateOperationsInput | string
    bio?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lightAlterPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    darkAlterPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    birthDate?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    personalEmail?: StringFieldUpdateOperationsInput | string
    cvAccessCodeHash?: StringFieldUpdateOperationsInput | string
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OwnerProfileUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    githubUsername?: StringFieldUpdateOperationsInput | string
    major?: StringFieldUpdateOperationsInput | string
    campus?: StringFieldUpdateOperationsInput | string
    bio?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    lightAlterPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    darkAlterPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    birthDate?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    personalEmail?: StringFieldUpdateOperationsInput | string
    cvAccessCodeHash?: StringFieldUpdateOperationsInput | string
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MateriCreateInput = {
    id?: string
    name: string
    slug: string
    description?: string
    logoUrl?: string | null
    percent?: number
    sessions?: number
    lastDelta?: number
    level?: string
    showOnPortfolio?: boolean
    weakPointsJson?: string
    nextReviewAt?: Date | string | null
    reviewIntervalDays?: number
    order?: number
    updatedAt?: Date | string
    createdAt?: Date | string
    studySessions?: StudySessionCreateNestedManyWithoutMateriInput
  }

  export type MateriUncheckedCreateInput = {
    id?: string
    name: string
    slug: string
    description?: string
    logoUrl?: string | null
    percent?: number
    sessions?: number
    lastDelta?: number
    level?: string
    showOnPortfolio?: boolean
    weakPointsJson?: string
    nextReviewAt?: Date | string | null
    reviewIntervalDays?: number
    order?: number
    updatedAt?: Date | string
    createdAt?: Date | string
    studySessions?: StudySessionUncheckedCreateNestedManyWithoutMateriInput
  }

  export type MateriUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    percent?: FloatFieldUpdateOperationsInput | number
    sessions?: IntFieldUpdateOperationsInput | number
    lastDelta?: FloatFieldUpdateOperationsInput | number
    level?: StringFieldUpdateOperationsInput | string
    showOnPortfolio?: BoolFieldUpdateOperationsInput | boolean
    weakPointsJson?: StringFieldUpdateOperationsInput | string
    nextReviewAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewIntervalDays?: IntFieldUpdateOperationsInput | number
    order?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studySessions?: StudySessionUpdateManyWithoutMateriNestedInput
  }

  export type MateriUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    percent?: FloatFieldUpdateOperationsInput | number
    sessions?: IntFieldUpdateOperationsInput | number
    lastDelta?: FloatFieldUpdateOperationsInput | number
    level?: StringFieldUpdateOperationsInput | string
    showOnPortfolio?: BoolFieldUpdateOperationsInput | boolean
    weakPointsJson?: StringFieldUpdateOperationsInput | string
    nextReviewAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewIntervalDays?: IntFieldUpdateOperationsInput | number
    order?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studySessions?: StudySessionUncheckedUpdateManyWithoutMateriNestedInput
  }

  export type MateriCreateManyInput = {
    id?: string
    name: string
    slug: string
    description?: string
    logoUrl?: string | null
    percent?: number
    sessions?: number
    lastDelta?: number
    level?: string
    showOnPortfolio?: boolean
    weakPointsJson?: string
    nextReviewAt?: Date | string | null
    reviewIntervalDays?: number
    order?: number
    updatedAt?: Date | string
    createdAt?: Date | string
  }

  export type MateriUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    percent?: FloatFieldUpdateOperationsInput | number
    sessions?: IntFieldUpdateOperationsInput | number
    lastDelta?: FloatFieldUpdateOperationsInput | number
    level?: StringFieldUpdateOperationsInput | string
    showOnPortfolio?: BoolFieldUpdateOperationsInput | boolean
    weakPointsJson?: StringFieldUpdateOperationsInput | string
    nextReviewAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewIntervalDays?: IntFieldUpdateOperationsInput | number
    order?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MateriUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    percent?: FloatFieldUpdateOperationsInput | number
    sessions?: IntFieldUpdateOperationsInput | number
    lastDelta?: FloatFieldUpdateOperationsInput | number
    level?: StringFieldUpdateOperationsInput | string
    showOnPortfolio?: BoolFieldUpdateOperationsInput | boolean
    weakPointsJson?: StringFieldUpdateOperationsInput | string
    nextReviewAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewIntervalDays?: IntFieldUpdateOperationsInput | number
    order?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudySessionCreateInput = {
    id?: string
    videoUrl: string
    videoTitle: string
    platform?: string
    difficulty?: string
    topicMixJson?: string
    score: number
    delta: number
    reason: string
    feedbackJson?: string
    createdAt?: Date | string
    materi: MateriCreateNestedOneWithoutStudySessionsInput
  }

  export type StudySessionUncheckedCreateInput = {
    id?: string
    materiId: string
    videoUrl: string
    videoTitle: string
    platform?: string
    difficulty?: string
    topicMixJson?: string
    score: number
    delta: number
    reason: string
    feedbackJson?: string
    createdAt?: Date | string
  }

  export type StudySessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    videoUrl?: StringFieldUpdateOperationsInput | string
    videoTitle?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    topicMixJson?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    delta?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    feedbackJson?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    materi?: MateriUpdateOneRequiredWithoutStudySessionsNestedInput
  }

  export type StudySessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    materiId?: StringFieldUpdateOperationsInput | string
    videoUrl?: StringFieldUpdateOperationsInput | string
    videoTitle?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    topicMixJson?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    delta?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    feedbackJson?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudySessionCreateManyInput = {
    id?: string
    materiId: string
    videoUrl: string
    videoTitle: string
    platform?: string
    difficulty?: string
    topicMixJson?: string
    score: number
    delta: number
    reason: string
    feedbackJson?: string
    createdAt?: Date | string
  }

  export type StudySessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    videoUrl?: StringFieldUpdateOperationsInput | string
    videoTitle?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    topicMixJson?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    delta?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    feedbackJson?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudySessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    materiId?: StringFieldUpdateOperationsInput | string
    videoUrl?: StringFieldUpdateOperationsInput | string
    videoTitle?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    topicMixJson?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    delta?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    feedbackJson?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SocialAccountCreateInput = {
    id?: string
    platform: string
    label: string
    url: string
    order?: number
  }

  export type SocialAccountUncheckedCreateInput = {
    id?: string
    platform: string
    label: string
    url: string
    order?: number
  }

  export type SocialAccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type SocialAccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type SocialAccountCreateManyInput = {
    id?: string
    platform: string
    label: string
    url: string
    order?: number
  }

  export type SocialAccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type SocialAccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    label?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type ExperienceItemCreateInput = {
    id?: string
    role: string
    company: string
    type: string
    start: string
    end?: string | null
    description: string
    order?: number
  }

  export type ExperienceItemUncheckedCreateInput = {
    id?: string
    role: string
    company: string
    type: string
    start: string
    end?: string | null
    description: string
    order?: number
  }

  export type ExperienceItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    start?: StringFieldUpdateOperationsInput | string
    end?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type ExperienceItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    start?: StringFieldUpdateOperationsInput | string
    end?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type ExperienceItemCreateManyInput = {
    id?: string
    role: string
    company: string
    type: string
    start: string
    end?: string | null
    description: string
    order?: number
  }

  export type ExperienceItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    start?: StringFieldUpdateOperationsInput | string
    end?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type ExperienceItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    company?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    start?: StringFieldUpdateOperationsInput | string
    end?: NullableStringFieldUpdateOperationsInput | string | null
    description?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
  }

  export type DiscoveryItemCreateInput = {
    id?: string
    kind: string
    title: string
    url: string
    platform: string
    materiTag: string
    metaJson?: string
    scheduledLabel?: string
    createdAt?: Date | string
  }

  export type DiscoveryItemUncheckedCreateInput = {
    id?: string
    kind: string
    title: string
    url: string
    platform: string
    materiTag: string
    metaJson?: string
    scheduledLabel?: string
    createdAt?: Date | string
  }

  export type DiscoveryItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kind?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    materiTag?: StringFieldUpdateOperationsInput | string
    metaJson?: StringFieldUpdateOperationsInput | string
    scheduledLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DiscoveryItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kind?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    materiTag?: StringFieldUpdateOperationsInput | string
    metaJson?: StringFieldUpdateOperationsInput | string
    scheduledLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DiscoveryItemCreateManyInput = {
    id?: string
    kind: string
    title: string
    url: string
    platform: string
    materiTag: string
    metaJson?: string
    scheduledLabel?: string
    createdAt?: Date | string
  }

  export type DiscoveryItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    kind?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    materiTag?: StringFieldUpdateOperationsInput | string
    metaJson?: StringFieldUpdateOperationsInput | string
    scheduledLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DiscoveryItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    kind?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    materiTag?: StringFieldUpdateOperationsInput | string
    metaJson?: StringFieldUpdateOperationsInput | string
    scheduledLabel?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralThreadCreateInput = {
    id?: string
    title: string
    updatedAt?: Date | string
    createdAt?: Date | string
    messages?: GeneralMessageCreateNestedManyWithoutThreadInput
  }

  export type GeneralThreadUncheckedCreateInput = {
    id?: string
    title: string
    updatedAt?: Date | string
    createdAt?: Date | string
    messages?: GeneralMessageUncheckedCreateNestedManyWithoutThreadInput
  }

  export type GeneralThreadUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: GeneralMessageUpdateManyWithoutThreadNestedInput
  }

  export type GeneralThreadUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: GeneralMessageUncheckedUpdateManyWithoutThreadNestedInput
  }

  export type GeneralThreadCreateManyInput = {
    id?: string
    title: string
    updatedAt?: Date | string
    createdAt?: Date | string
  }

  export type GeneralThreadUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralThreadUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralMessageCreateInput = {
    id?: string
    role: string
    content: string
    createdAt?: Date | string
    thread: GeneralThreadCreateNestedOneWithoutMessagesInput
  }

  export type GeneralMessageUncheckedCreateInput = {
    id?: string
    threadId: string
    role: string
    content: string
    createdAt?: Date | string
  }

  export type GeneralMessageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    thread?: GeneralThreadUpdateOneRequiredWithoutMessagesNestedInput
  }

  export type GeneralMessageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    threadId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralMessageCreateManyInput = {
    id?: string
    threadId: string
    role: string
    content: string
    createdAt?: Date | string
  }

  export type GeneralMessageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralMessageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    threadId?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SyncLogCreateInput = {
    id?: string
    endpoint: string
    statusCode: number
    summary: string
    createdAt?: Date | string
  }

  export type SyncLogUncheckedCreateInput = {
    id?: string
    endpoint: string
    statusCode: number
    summary: string
    createdAt?: Date | string
  }

  export type SyncLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    statusCode?: IntFieldUpdateOperationsInput | number
    summary?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SyncLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    statusCode?: IntFieldUpdateOperationsInput | number
    summary?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SyncLogCreateManyInput = {
    id?: string
    endpoint: string
    statusCode: number
    summary: string
    createdAt?: Date | string
  }

  export type SyncLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    statusCode?: IntFieldUpdateOperationsInput | number
    summary?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SyncLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    statusCode?: IntFieldUpdateOperationsInput | number
    summary?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type OwnerProfileCountOrderByAggregateInput = {
    id?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    githubUsername?: SortOrder
    major?: SortOrder
    campus?: SortOrder
    bio?: SortOrder
    status?: SortOrder
    photoUrl?: SortOrder
    lightAlterPhotoUrl?: SortOrder
    darkAlterPhotoUrl?: SortOrder
    birthDate?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    personalEmail?: SortOrder
    cvAccessCodeHash?: SortOrder
    lastSyncedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OwnerProfileAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type OwnerProfileMaxOrderByAggregateInput = {
    id?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    githubUsername?: SortOrder
    major?: SortOrder
    campus?: SortOrder
    bio?: SortOrder
    status?: SortOrder
    photoUrl?: SortOrder
    lightAlterPhotoUrl?: SortOrder
    darkAlterPhotoUrl?: SortOrder
    birthDate?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    personalEmail?: SortOrder
    cvAccessCodeHash?: SortOrder
    lastSyncedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OwnerProfileMinOrderByAggregateInput = {
    id?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    githubUsername?: SortOrder
    major?: SortOrder
    campus?: SortOrder
    bio?: SortOrder
    status?: SortOrder
    photoUrl?: SortOrder
    lightAlterPhotoUrl?: SortOrder
    darkAlterPhotoUrl?: SortOrder
    birthDate?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    personalEmail?: SortOrder
    cvAccessCodeHash?: SortOrder
    lastSyncedAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OwnerProfileSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type StudySessionListRelationFilter = {
    every?: StudySessionWhereInput
    some?: StudySessionWhereInput
    none?: StudySessionWhereInput
  }

  export type StudySessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MateriCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    logoUrl?: SortOrder
    percent?: SortOrder
    sessions?: SortOrder
    lastDelta?: SortOrder
    level?: SortOrder
    showOnPortfolio?: SortOrder
    weakPointsJson?: SortOrder
    nextReviewAt?: SortOrder
    reviewIntervalDays?: SortOrder
    order?: SortOrder
    updatedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type MateriAvgOrderByAggregateInput = {
    percent?: SortOrder
    sessions?: SortOrder
    lastDelta?: SortOrder
    reviewIntervalDays?: SortOrder
    order?: SortOrder
  }

  export type MateriMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    logoUrl?: SortOrder
    percent?: SortOrder
    sessions?: SortOrder
    lastDelta?: SortOrder
    level?: SortOrder
    showOnPortfolio?: SortOrder
    weakPointsJson?: SortOrder
    nextReviewAt?: SortOrder
    reviewIntervalDays?: SortOrder
    order?: SortOrder
    updatedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type MateriMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    logoUrl?: SortOrder
    percent?: SortOrder
    sessions?: SortOrder
    lastDelta?: SortOrder
    level?: SortOrder
    showOnPortfolio?: SortOrder
    weakPointsJson?: SortOrder
    nextReviewAt?: SortOrder
    reviewIntervalDays?: SortOrder
    order?: SortOrder
    updatedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type MateriSumOrderByAggregateInput = {
    percent?: SortOrder
    sessions?: SortOrder
    lastDelta?: SortOrder
    reviewIntervalDays?: SortOrder
    order?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type MateriScalarRelationFilter = {
    is?: MateriWhereInput
    isNot?: MateriWhereInput
  }

  export type StudySessionCountOrderByAggregateInput = {
    id?: SortOrder
    materiId?: SortOrder
    videoUrl?: SortOrder
    videoTitle?: SortOrder
    platform?: SortOrder
    difficulty?: SortOrder
    topicMixJson?: SortOrder
    score?: SortOrder
    delta?: SortOrder
    reason?: SortOrder
    feedbackJson?: SortOrder
    createdAt?: SortOrder
  }

  export type StudySessionAvgOrderByAggregateInput = {
    score?: SortOrder
    delta?: SortOrder
  }

  export type StudySessionMaxOrderByAggregateInput = {
    id?: SortOrder
    materiId?: SortOrder
    videoUrl?: SortOrder
    videoTitle?: SortOrder
    platform?: SortOrder
    difficulty?: SortOrder
    topicMixJson?: SortOrder
    score?: SortOrder
    delta?: SortOrder
    reason?: SortOrder
    feedbackJson?: SortOrder
    createdAt?: SortOrder
  }

  export type StudySessionMinOrderByAggregateInput = {
    id?: SortOrder
    materiId?: SortOrder
    videoUrl?: SortOrder
    videoTitle?: SortOrder
    platform?: SortOrder
    difficulty?: SortOrder
    topicMixJson?: SortOrder
    score?: SortOrder
    delta?: SortOrder
    reason?: SortOrder
    feedbackJson?: SortOrder
    createdAt?: SortOrder
  }

  export type StudySessionSumOrderByAggregateInput = {
    score?: SortOrder
    delta?: SortOrder
  }

  export type SocialAccountCountOrderByAggregateInput = {
    id?: SortOrder
    platform?: SortOrder
    label?: SortOrder
    url?: SortOrder
    order?: SortOrder
  }

  export type SocialAccountAvgOrderByAggregateInput = {
    order?: SortOrder
  }

  export type SocialAccountMaxOrderByAggregateInput = {
    id?: SortOrder
    platform?: SortOrder
    label?: SortOrder
    url?: SortOrder
    order?: SortOrder
  }

  export type SocialAccountMinOrderByAggregateInput = {
    id?: SortOrder
    platform?: SortOrder
    label?: SortOrder
    url?: SortOrder
    order?: SortOrder
  }

  export type SocialAccountSumOrderByAggregateInput = {
    order?: SortOrder
  }

  export type ExperienceItemCountOrderByAggregateInput = {
    id?: SortOrder
    role?: SortOrder
    company?: SortOrder
    type?: SortOrder
    start?: SortOrder
    end?: SortOrder
    description?: SortOrder
    order?: SortOrder
  }

  export type ExperienceItemAvgOrderByAggregateInput = {
    order?: SortOrder
  }

  export type ExperienceItemMaxOrderByAggregateInput = {
    id?: SortOrder
    role?: SortOrder
    company?: SortOrder
    type?: SortOrder
    start?: SortOrder
    end?: SortOrder
    description?: SortOrder
    order?: SortOrder
  }

  export type ExperienceItemMinOrderByAggregateInput = {
    id?: SortOrder
    role?: SortOrder
    company?: SortOrder
    type?: SortOrder
    start?: SortOrder
    end?: SortOrder
    description?: SortOrder
    order?: SortOrder
  }

  export type ExperienceItemSumOrderByAggregateInput = {
    order?: SortOrder
  }

  export type DiscoveryItemCountOrderByAggregateInput = {
    id?: SortOrder
    kind?: SortOrder
    title?: SortOrder
    url?: SortOrder
    platform?: SortOrder
    materiTag?: SortOrder
    metaJson?: SortOrder
    scheduledLabel?: SortOrder
    createdAt?: SortOrder
  }

  export type DiscoveryItemMaxOrderByAggregateInput = {
    id?: SortOrder
    kind?: SortOrder
    title?: SortOrder
    url?: SortOrder
    platform?: SortOrder
    materiTag?: SortOrder
    metaJson?: SortOrder
    scheduledLabel?: SortOrder
    createdAt?: SortOrder
  }

  export type DiscoveryItemMinOrderByAggregateInput = {
    id?: SortOrder
    kind?: SortOrder
    title?: SortOrder
    url?: SortOrder
    platform?: SortOrder
    materiTag?: SortOrder
    metaJson?: SortOrder
    scheduledLabel?: SortOrder
    createdAt?: SortOrder
  }

  export type GeneralMessageListRelationFilter = {
    every?: GeneralMessageWhereInput
    some?: GeneralMessageWhereInput
    none?: GeneralMessageWhereInput
  }

  export type GeneralMessageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type GeneralThreadCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    updatedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type GeneralThreadMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    updatedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type GeneralThreadMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    updatedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type GeneralThreadScalarRelationFilter = {
    is?: GeneralThreadWhereInput
    isNot?: GeneralThreadWhereInput
  }

  export type GeneralMessageCountOrderByAggregateInput = {
    id?: SortOrder
    threadId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
  }

  export type GeneralMessageMaxOrderByAggregateInput = {
    id?: SortOrder
    threadId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
  }

  export type GeneralMessageMinOrderByAggregateInput = {
    id?: SortOrder
    threadId?: SortOrder
    role?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
  }

  export type SyncLogCountOrderByAggregateInput = {
    id?: SortOrder
    endpoint?: SortOrder
    statusCode?: SortOrder
    summary?: SortOrder
    createdAt?: SortOrder
  }

  export type SyncLogAvgOrderByAggregateInput = {
    statusCode?: SortOrder
  }

  export type SyncLogMaxOrderByAggregateInput = {
    id?: SortOrder
    endpoint?: SortOrder
    statusCode?: SortOrder
    summary?: SortOrder
    createdAt?: SortOrder
  }

  export type SyncLogMinOrderByAggregateInput = {
    id?: SortOrder
    endpoint?: SortOrder
    statusCode?: SortOrder
    summary?: SortOrder
    createdAt?: SortOrder
  }

  export type SyncLogSumOrderByAggregateInput = {
    statusCode?: SortOrder
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type StudySessionCreateNestedManyWithoutMateriInput = {
    create?: XOR<StudySessionCreateWithoutMateriInput, StudySessionUncheckedCreateWithoutMateriInput> | StudySessionCreateWithoutMateriInput[] | StudySessionUncheckedCreateWithoutMateriInput[]
    connectOrCreate?: StudySessionCreateOrConnectWithoutMateriInput | StudySessionCreateOrConnectWithoutMateriInput[]
    createMany?: StudySessionCreateManyMateriInputEnvelope
    connect?: StudySessionWhereUniqueInput | StudySessionWhereUniqueInput[]
  }

  export type StudySessionUncheckedCreateNestedManyWithoutMateriInput = {
    create?: XOR<StudySessionCreateWithoutMateriInput, StudySessionUncheckedCreateWithoutMateriInput> | StudySessionCreateWithoutMateriInput[] | StudySessionUncheckedCreateWithoutMateriInput[]
    connectOrCreate?: StudySessionCreateOrConnectWithoutMateriInput | StudySessionCreateOrConnectWithoutMateriInput[]
    createMany?: StudySessionCreateManyMateriInputEnvelope
    connect?: StudySessionWhereUniqueInput | StudySessionWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type StudySessionUpdateManyWithoutMateriNestedInput = {
    create?: XOR<StudySessionCreateWithoutMateriInput, StudySessionUncheckedCreateWithoutMateriInput> | StudySessionCreateWithoutMateriInput[] | StudySessionUncheckedCreateWithoutMateriInput[]
    connectOrCreate?: StudySessionCreateOrConnectWithoutMateriInput | StudySessionCreateOrConnectWithoutMateriInput[]
    upsert?: StudySessionUpsertWithWhereUniqueWithoutMateriInput | StudySessionUpsertWithWhereUniqueWithoutMateriInput[]
    createMany?: StudySessionCreateManyMateriInputEnvelope
    set?: StudySessionWhereUniqueInput | StudySessionWhereUniqueInput[]
    disconnect?: StudySessionWhereUniqueInput | StudySessionWhereUniqueInput[]
    delete?: StudySessionWhereUniqueInput | StudySessionWhereUniqueInput[]
    connect?: StudySessionWhereUniqueInput | StudySessionWhereUniqueInput[]
    update?: StudySessionUpdateWithWhereUniqueWithoutMateriInput | StudySessionUpdateWithWhereUniqueWithoutMateriInput[]
    updateMany?: StudySessionUpdateManyWithWhereWithoutMateriInput | StudySessionUpdateManyWithWhereWithoutMateriInput[]
    deleteMany?: StudySessionScalarWhereInput | StudySessionScalarWhereInput[]
  }

  export type StudySessionUncheckedUpdateManyWithoutMateriNestedInput = {
    create?: XOR<StudySessionCreateWithoutMateriInput, StudySessionUncheckedCreateWithoutMateriInput> | StudySessionCreateWithoutMateriInput[] | StudySessionUncheckedCreateWithoutMateriInput[]
    connectOrCreate?: StudySessionCreateOrConnectWithoutMateriInput | StudySessionCreateOrConnectWithoutMateriInput[]
    upsert?: StudySessionUpsertWithWhereUniqueWithoutMateriInput | StudySessionUpsertWithWhereUniqueWithoutMateriInput[]
    createMany?: StudySessionCreateManyMateriInputEnvelope
    set?: StudySessionWhereUniqueInput | StudySessionWhereUniqueInput[]
    disconnect?: StudySessionWhereUniqueInput | StudySessionWhereUniqueInput[]
    delete?: StudySessionWhereUniqueInput | StudySessionWhereUniqueInput[]
    connect?: StudySessionWhereUniqueInput | StudySessionWhereUniqueInput[]
    update?: StudySessionUpdateWithWhereUniqueWithoutMateriInput | StudySessionUpdateWithWhereUniqueWithoutMateriInput[]
    updateMany?: StudySessionUpdateManyWithWhereWithoutMateriInput | StudySessionUpdateManyWithWhereWithoutMateriInput[]
    deleteMany?: StudySessionScalarWhereInput | StudySessionScalarWhereInput[]
  }

  export type MateriCreateNestedOneWithoutStudySessionsInput = {
    create?: XOR<MateriCreateWithoutStudySessionsInput, MateriUncheckedCreateWithoutStudySessionsInput>
    connectOrCreate?: MateriCreateOrConnectWithoutStudySessionsInput
    connect?: MateriWhereUniqueInput
  }

  export type MateriUpdateOneRequiredWithoutStudySessionsNestedInput = {
    create?: XOR<MateriCreateWithoutStudySessionsInput, MateriUncheckedCreateWithoutStudySessionsInput>
    connectOrCreate?: MateriCreateOrConnectWithoutStudySessionsInput
    upsert?: MateriUpsertWithoutStudySessionsInput
    connect?: MateriWhereUniqueInput
    update?: XOR<XOR<MateriUpdateToOneWithWhereWithoutStudySessionsInput, MateriUpdateWithoutStudySessionsInput>, MateriUncheckedUpdateWithoutStudySessionsInput>
  }

  export type GeneralMessageCreateNestedManyWithoutThreadInput = {
    create?: XOR<GeneralMessageCreateWithoutThreadInput, GeneralMessageUncheckedCreateWithoutThreadInput> | GeneralMessageCreateWithoutThreadInput[] | GeneralMessageUncheckedCreateWithoutThreadInput[]
    connectOrCreate?: GeneralMessageCreateOrConnectWithoutThreadInput | GeneralMessageCreateOrConnectWithoutThreadInput[]
    createMany?: GeneralMessageCreateManyThreadInputEnvelope
    connect?: GeneralMessageWhereUniqueInput | GeneralMessageWhereUniqueInput[]
  }

  export type GeneralMessageUncheckedCreateNestedManyWithoutThreadInput = {
    create?: XOR<GeneralMessageCreateWithoutThreadInput, GeneralMessageUncheckedCreateWithoutThreadInput> | GeneralMessageCreateWithoutThreadInput[] | GeneralMessageUncheckedCreateWithoutThreadInput[]
    connectOrCreate?: GeneralMessageCreateOrConnectWithoutThreadInput | GeneralMessageCreateOrConnectWithoutThreadInput[]
    createMany?: GeneralMessageCreateManyThreadInputEnvelope
    connect?: GeneralMessageWhereUniqueInput | GeneralMessageWhereUniqueInput[]
  }

  export type GeneralMessageUpdateManyWithoutThreadNestedInput = {
    create?: XOR<GeneralMessageCreateWithoutThreadInput, GeneralMessageUncheckedCreateWithoutThreadInput> | GeneralMessageCreateWithoutThreadInput[] | GeneralMessageUncheckedCreateWithoutThreadInput[]
    connectOrCreate?: GeneralMessageCreateOrConnectWithoutThreadInput | GeneralMessageCreateOrConnectWithoutThreadInput[]
    upsert?: GeneralMessageUpsertWithWhereUniqueWithoutThreadInput | GeneralMessageUpsertWithWhereUniqueWithoutThreadInput[]
    createMany?: GeneralMessageCreateManyThreadInputEnvelope
    set?: GeneralMessageWhereUniqueInput | GeneralMessageWhereUniqueInput[]
    disconnect?: GeneralMessageWhereUniqueInput | GeneralMessageWhereUniqueInput[]
    delete?: GeneralMessageWhereUniqueInput | GeneralMessageWhereUniqueInput[]
    connect?: GeneralMessageWhereUniqueInput | GeneralMessageWhereUniqueInput[]
    update?: GeneralMessageUpdateWithWhereUniqueWithoutThreadInput | GeneralMessageUpdateWithWhereUniqueWithoutThreadInput[]
    updateMany?: GeneralMessageUpdateManyWithWhereWithoutThreadInput | GeneralMessageUpdateManyWithWhereWithoutThreadInput[]
    deleteMany?: GeneralMessageScalarWhereInput | GeneralMessageScalarWhereInput[]
  }

  export type GeneralMessageUncheckedUpdateManyWithoutThreadNestedInput = {
    create?: XOR<GeneralMessageCreateWithoutThreadInput, GeneralMessageUncheckedCreateWithoutThreadInput> | GeneralMessageCreateWithoutThreadInput[] | GeneralMessageUncheckedCreateWithoutThreadInput[]
    connectOrCreate?: GeneralMessageCreateOrConnectWithoutThreadInput | GeneralMessageCreateOrConnectWithoutThreadInput[]
    upsert?: GeneralMessageUpsertWithWhereUniqueWithoutThreadInput | GeneralMessageUpsertWithWhereUniqueWithoutThreadInput[]
    createMany?: GeneralMessageCreateManyThreadInputEnvelope
    set?: GeneralMessageWhereUniqueInput | GeneralMessageWhereUniqueInput[]
    disconnect?: GeneralMessageWhereUniqueInput | GeneralMessageWhereUniqueInput[]
    delete?: GeneralMessageWhereUniqueInput | GeneralMessageWhereUniqueInput[]
    connect?: GeneralMessageWhereUniqueInput | GeneralMessageWhereUniqueInput[]
    update?: GeneralMessageUpdateWithWhereUniqueWithoutThreadInput | GeneralMessageUpdateWithWhereUniqueWithoutThreadInput[]
    updateMany?: GeneralMessageUpdateManyWithWhereWithoutThreadInput | GeneralMessageUpdateManyWithWhereWithoutThreadInput[]
    deleteMany?: GeneralMessageScalarWhereInput | GeneralMessageScalarWhereInput[]
  }

  export type GeneralThreadCreateNestedOneWithoutMessagesInput = {
    create?: XOR<GeneralThreadCreateWithoutMessagesInput, GeneralThreadUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: GeneralThreadCreateOrConnectWithoutMessagesInput
    connect?: GeneralThreadWhereUniqueInput
  }

  export type GeneralThreadUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: XOR<GeneralThreadCreateWithoutMessagesInput, GeneralThreadUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: GeneralThreadCreateOrConnectWithoutMessagesInput
    upsert?: GeneralThreadUpsertWithoutMessagesInput
    connect?: GeneralThreadWhereUniqueInput
    update?: XOR<XOR<GeneralThreadUpdateToOneWithWhereWithoutMessagesInput, GeneralThreadUpdateWithoutMessagesInput>, GeneralThreadUncheckedUpdateWithoutMessagesInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type StudySessionCreateWithoutMateriInput = {
    id?: string
    videoUrl: string
    videoTitle: string
    platform?: string
    difficulty?: string
    topicMixJson?: string
    score: number
    delta: number
    reason: string
    feedbackJson?: string
    createdAt?: Date | string
  }

  export type StudySessionUncheckedCreateWithoutMateriInput = {
    id?: string
    videoUrl: string
    videoTitle: string
    platform?: string
    difficulty?: string
    topicMixJson?: string
    score: number
    delta: number
    reason: string
    feedbackJson?: string
    createdAt?: Date | string
  }

  export type StudySessionCreateOrConnectWithoutMateriInput = {
    where: StudySessionWhereUniqueInput
    create: XOR<StudySessionCreateWithoutMateriInput, StudySessionUncheckedCreateWithoutMateriInput>
  }

  export type StudySessionCreateManyMateriInputEnvelope = {
    data: StudySessionCreateManyMateriInput | StudySessionCreateManyMateriInput[]
  }

  export type StudySessionUpsertWithWhereUniqueWithoutMateriInput = {
    where: StudySessionWhereUniqueInput
    update: XOR<StudySessionUpdateWithoutMateriInput, StudySessionUncheckedUpdateWithoutMateriInput>
    create: XOR<StudySessionCreateWithoutMateriInput, StudySessionUncheckedCreateWithoutMateriInput>
  }

  export type StudySessionUpdateWithWhereUniqueWithoutMateriInput = {
    where: StudySessionWhereUniqueInput
    data: XOR<StudySessionUpdateWithoutMateriInput, StudySessionUncheckedUpdateWithoutMateriInput>
  }

  export type StudySessionUpdateManyWithWhereWithoutMateriInput = {
    where: StudySessionScalarWhereInput
    data: XOR<StudySessionUpdateManyMutationInput, StudySessionUncheckedUpdateManyWithoutMateriInput>
  }

  export type StudySessionScalarWhereInput = {
    AND?: StudySessionScalarWhereInput | StudySessionScalarWhereInput[]
    OR?: StudySessionScalarWhereInput[]
    NOT?: StudySessionScalarWhereInput | StudySessionScalarWhereInput[]
    id?: StringFilter<"StudySession"> | string
    materiId?: StringFilter<"StudySession"> | string
    videoUrl?: StringFilter<"StudySession"> | string
    videoTitle?: StringFilter<"StudySession"> | string
    platform?: StringFilter<"StudySession"> | string
    difficulty?: StringFilter<"StudySession"> | string
    topicMixJson?: StringFilter<"StudySession"> | string
    score?: IntFilter<"StudySession"> | number
    delta?: FloatFilter<"StudySession"> | number
    reason?: StringFilter<"StudySession"> | string
    feedbackJson?: StringFilter<"StudySession"> | string
    createdAt?: DateTimeFilter<"StudySession"> | Date | string
  }

  export type MateriCreateWithoutStudySessionsInput = {
    id?: string
    name: string
    slug: string
    description?: string
    logoUrl?: string | null
    percent?: number
    sessions?: number
    lastDelta?: number
    level?: string
    showOnPortfolio?: boolean
    weakPointsJson?: string
    nextReviewAt?: Date | string | null
    reviewIntervalDays?: number
    order?: number
    updatedAt?: Date | string
    createdAt?: Date | string
  }

  export type MateriUncheckedCreateWithoutStudySessionsInput = {
    id?: string
    name: string
    slug: string
    description?: string
    logoUrl?: string | null
    percent?: number
    sessions?: number
    lastDelta?: number
    level?: string
    showOnPortfolio?: boolean
    weakPointsJson?: string
    nextReviewAt?: Date | string | null
    reviewIntervalDays?: number
    order?: number
    updatedAt?: Date | string
    createdAt?: Date | string
  }

  export type MateriCreateOrConnectWithoutStudySessionsInput = {
    where: MateriWhereUniqueInput
    create: XOR<MateriCreateWithoutStudySessionsInput, MateriUncheckedCreateWithoutStudySessionsInput>
  }

  export type MateriUpsertWithoutStudySessionsInput = {
    update: XOR<MateriUpdateWithoutStudySessionsInput, MateriUncheckedUpdateWithoutStudySessionsInput>
    create: XOR<MateriCreateWithoutStudySessionsInput, MateriUncheckedCreateWithoutStudySessionsInput>
    where?: MateriWhereInput
  }

  export type MateriUpdateToOneWithWhereWithoutStudySessionsInput = {
    where?: MateriWhereInput
    data: XOR<MateriUpdateWithoutStudySessionsInput, MateriUncheckedUpdateWithoutStudySessionsInput>
  }

  export type MateriUpdateWithoutStudySessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    percent?: FloatFieldUpdateOperationsInput | number
    sessions?: IntFieldUpdateOperationsInput | number
    lastDelta?: FloatFieldUpdateOperationsInput | number
    level?: StringFieldUpdateOperationsInput | string
    showOnPortfolio?: BoolFieldUpdateOperationsInput | boolean
    weakPointsJson?: StringFieldUpdateOperationsInput | string
    nextReviewAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewIntervalDays?: IntFieldUpdateOperationsInput | number
    order?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MateriUncheckedUpdateWithoutStudySessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    percent?: FloatFieldUpdateOperationsInput | number
    sessions?: IntFieldUpdateOperationsInput | number
    lastDelta?: FloatFieldUpdateOperationsInput | number
    level?: StringFieldUpdateOperationsInput | string
    showOnPortfolio?: BoolFieldUpdateOperationsInput | boolean
    weakPointsJson?: StringFieldUpdateOperationsInput | string
    nextReviewAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewIntervalDays?: IntFieldUpdateOperationsInput | number
    order?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralMessageCreateWithoutThreadInput = {
    id?: string
    role: string
    content: string
    createdAt?: Date | string
  }

  export type GeneralMessageUncheckedCreateWithoutThreadInput = {
    id?: string
    role: string
    content: string
    createdAt?: Date | string
  }

  export type GeneralMessageCreateOrConnectWithoutThreadInput = {
    where: GeneralMessageWhereUniqueInput
    create: XOR<GeneralMessageCreateWithoutThreadInput, GeneralMessageUncheckedCreateWithoutThreadInput>
  }

  export type GeneralMessageCreateManyThreadInputEnvelope = {
    data: GeneralMessageCreateManyThreadInput | GeneralMessageCreateManyThreadInput[]
  }

  export type GeneralMessageUpsertWithWhereUniqueWithoutThreadInput = {
    where: GeneralMessageWhereUniqueInput
    update: XOR<GeneralMessageUpdateWithoutThreadInput, GeneralMessageUncheckedUpdateWithoutThreadInput>
    create: XOR<GeneralMessageCreateWithoutThreadInput, GeneralMessageUncheckedCreateWithoutThreadInput>
  }

  export type GeneralMessageUpdateWithWhereUniqueWithoutThreadInput = {
    where: GeneralMessageWhereUniqueInput
    data: XOR<GeneralMessageUpdateWithoutThreadInput, GeneralMessageUncheckedUpdateWithoutThreadInput>
  }

  export type GeneralMessageUpdateManyWithWhereWithoutThreadInput = {
    where: GeneralMessageScalarWhereInput
    data: XOR<GeneralMessageUpdateManyMutationInput, GeneralMessageUncheckedUpdateManyWithoutThreadInput>
  }

  export type GeneralMessageScalarWhereInput = {
    AND?: GeneralMessageScalarWhereInput | GeneralMessageScalarWhereInput[]
    OR?: GeneralMessageScalarWhereInput[]
    NOT?: GeneralMessageScalarWhereInput | GeneralMessageScalarWhereInput[]
    id?: StringFilter<"GeneralMessage"> | string
    threadId?: StringFilter<"GeneralMessage"> | string
    role?: StringFilter<"GeneralMessage"> | string
    content?: StringFilter<"GeneralMessage"> | string
    createdAt?: DateTimeFilter<"GeneralMessage"> | Date | string
  }

  export type GeneralThreadCreateWithoutMessagesInput = {
    id?: string
    title: string
    updatedAt?: Date | string
    createdAt?: Date | string
  }

  export type GeneralThreadUncheckedCreateWithoutMessagesInput = {
    id?: string
    title: string
    updatedAt?: Date | string
    createdAt?: Date | string
  }

  export type GeneralThreadCreateOrConnectWithoutMessagesInput = {
    where: GeneralThreadWhereUniqueInput
    create: XOR<GeneralThreadCreateWithoutMessagesInput, GeneralThreadUncheckedCreateWithoutMessagesInput>
  }

  export type GeneralThreadUpsertWithoutMessagesInput = {
    update: XOR<GeneralThreadUpdateWithoutMessagesInput, GeneralThreadUncheckedUpdateWithoutMessagesInput>
    create: XOR<GeneralThreadCreateWithoutMessagesInput, GeneralThreadUncheckedCreateWithoutMessagesInput>
    where?: GeneralThreadWhereInput
  }

  export type GeneralThreadUpdateToOneWithWhereWithoutMessagesInput = {
    where?: GeneralThreadWhereInput
    data: XOR<GeneralThreadUpdateWithoutMessagesInput, GeneralThreadUncheckedUpdateWithoutMessagesInput>
  }

  export type GeneralThreadUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralThreadUncheckedUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudySessionCreateManyMateriInput = {
    id?: string
    videoUrl: string
    videoTitle: string
    platform?: string
    difficulty?: string
    topicMixJson?: string
    score: number
    delta: number
    reason: string
    feedbackJson?: string
    createdAt?: Date | string
  }

  export type StudySessionUpdateWithoutMateriInput = {
    id?: StringFieldUpdateOperationsInput | string
    videoUrl?: StringFieldUpdateOperationsInput | string
    videoTitle?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    topicMixJson?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    delta?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    feedbackJson?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudySessionUncheckedUpdateWithoutMateriInput = {
    id?: StringFieldUpdateOperationsInput | string
    videoUrl?: StringFieldUpdateOperationsInput | string
    videoTitle?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    topicMixJson?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    delta?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    feedbackJson?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudySessionUncheckedUpdateManyWithoutMateriInput = {
    id?: StringFieldUpdateOperationsInput | string
    videoUrl?: StringFieldUpdateOperationsInput | string
    videoTitle?: StringFieldUpdateOperationsInput | string
    platform?: StringFieldUpdateOperationsInput | string
    difficulty?: StringFieldUpdateOperationsInput | string
    topicMixJson?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    delta?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    feedbackJson?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralMessageCreateManyThreadInput = {
    id?: string
    role: string
    content: string
    createdAt?: Date | string
  }

  export type GeneralMessageUpdateWithoutThreadInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralMessageUncheckedUpdateWithoutThreadInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GeneralMessageUncheckedUpdateManyWithoutThreadInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}