<template>
    <!-- Main modal -->
    <div id="privacy-modal" data-modal-backdrop="static" tabindex="-1" aria-hidden="true" class="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
        <div class="relative p-4 w-full max-w-2xl max-h-full">
            <!-- Modal content -->
            <div class="relative bg-white rounded-[2rem] border border-primary/10 shadow-2xl shadow-ink/10">
                <!-- Modal header -->
                <div class="flex items-center justify-between p-5 md:p-6 border-b border-primary/10 rounded-t-[2rem]">
                    <h3 class="font-montserrat font-bold tracking-[-0.01em] text-xl text-primary">
                        Privacy
                        <em class="font-display font-semibold italic text-brass-dark">Policy</em>
                    </h3>
                    <button type="button" class="text-gray-500 bg-white border border-primary/15 hover:border-brass hover:text-brass-dark rounded-full text-sm w-9 h-9 ms-auto inline-flex justify-center items-center transition-colors" data-modal-hide="privacy-modal">
                        <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                        </svg>
                        <span class="sr-only">Close modal</span>
                    </button>
                </div>
                <!-- Modal body -->
                <div class="p-5 md:p-6">
                    <PrivacyPolicyText />
                </div>
                <!-- Modal footer -->
                <div class="flex items-center p-5 md:p-6 border-t border-primary/10 rounded-b-[2rem]">
                    <button data-modal-hide="privacy-modal" type="button" class="text-white bg-ink hover:bg-brass rounded-full font-montserrat text-xs font-semibold uppercase tracking-[0.12em] px-8 py-3 text-center transition-all duration-300 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2">Ok</button>
                </div>
            </div>
        </div>
    </div>
  </template>


  