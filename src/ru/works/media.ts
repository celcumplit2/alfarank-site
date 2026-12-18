import type {ImageMetadata} from 'astro';
const materials=import.meta.glob<ImageMetadata>('./media/*.{png,jpg,webp}',{eager:true,import:'default'});
export const media=(name:string)=>materials['./media/'+name];
