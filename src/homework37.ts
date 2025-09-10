//INTERFACE
interface PersonInterface {
    name: string
    age: number
    isActive: boolean
}

function createPerson(name: string, age: number, isActive: boolean): PersonInterface {
    return {
        name,
        age,
        isActive
    };
}

//CALCULATOR
function LogMethodCalls (
    target: any,
    propertyName: string,
    propertyDescriptor: PropertyDescriptor
): PropertyDescriptor {
    const originalMethod = propertyDescriptor.value;

    propertyDescriptor.value = function (...args: any[]) {
        console.log(`Calling "${propertyName}" with arguments: ${args.join(", ")}`);
        return originalMethod.apply(this, args);
    };
    return propertyDescriptor;
}

class Calculator {
    @LogMethodCalls
    add(a: number, b:number): number {
        return a + b;
    };

    @LogMethodCalls
    multiply(a: number, b: number): number {
        return a *b;
    };
}

//USERPROFILE
namespace UserProfile {
    export interface ProfileInterface {
        id: number
        name: string
        email: string
    };

    function generateID(): number {
        return Math.floor(Math.random() * 1_000_000);
    };

    export function createProfile(name: string, email: string): ProfileInterface {
        return {
            id: generateID(),
            name,
            email
        };
    };
}

export { createPerson, Calculator, UserProfile};