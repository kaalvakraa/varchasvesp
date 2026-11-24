export interface MessageTree { [key:string]:string|MessageTree }
export declare function resolveMessages(english:MessageTree,localized?:MessageTree):MessageTree;
